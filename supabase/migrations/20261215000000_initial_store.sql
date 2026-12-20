create table if not exists public.orders (
    id text primary key check (id ~ '^JBJ-[0-9]{8}-[A-F0-9]{24}$'),
    created_at timestamptz not null,
    updated_at timestamptz,
    payment_ref text not null unique,
    customer_email text not null,
    customer_phone text not null,
    payment_method text not null,
    payment_status text not null,
    amount_pesewas integer,
    currency text not null check (currency = 'GHS'),
    status_code text not null,
    order_data jsonb not null check (jsonb_typeof(order_data) = 'object')
);

create index if not exists orders_created_at_desc_idx
    on public.orders (created_at desc);

alter table public.orders enable row level security;
revoke all on table public.orders from anon, authenticated;
grant all on table public.orders to service_role;

create table if not exists public.edge_rate_limits (
    bucket_key text primary key,
    window_started_at timestamptz not null,
    request_count integer not null check (request_count > 0)
);

alter table public.edge_rate_limits enable row level security;
revoke all on table public.edge_rate_limits from anon, authenticated;
grant all on table public.edge_rate_limits to service_role;

create or replace function public.consume_edge_rate_limit(
    p_bucket_key text,
    p_limit integer,
    p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
    current_count integer;
begin
    if p_limit < 1 or p_window_seconds < 1 then
        raise exception 'Invalid rate-limit configuration';
    end if;

    insert into public.edge_rate_limits (bucket_key, window_started_at, request_count)
    values (p_bucket_key, now(), 1)
    on conflict (bucket_key) do update
    set window_started_at = case
            when public.edge_rate_limits.window_started_at
                <= now() - make_interval(secs => p_window_seconds)
            then now()
            else public.edge_rate_limits.window_started_at
        end,
        request_count = case
            when public.edge_rate_limits.window_started_at
                <= now() - make_interval(secs => p_window_seconds)
            then 1
            else public.edge_rate_limits.request_count + 1
        end
    returning request_count into current_count;

    return current_count <= p_limit;
end;
$$;

revoke all on function public.consume_edge_rate_limit(text, integer, integer)
    from public, anon, authenticated;
grant execute on function public.consume_edge_rate_limit(text, integer, integer)
    to service_role;

create or replace function public.mark_paystack_order_paid(
    p_order_id text,
    p_reference text,
    p_amount integer,
    p_currency text,
    p_email text,
    p_metadata_order_id text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    current_order public.orders%rowtype;
    next_order jsonb;
begin
    select * into current_order
    from public.orders
    where id = p_order_id
    for update;

    if not found then
        return jsonb_build_object('status', 'not_found');
    end if;

    if current_order.payment_status = 'paid' then
        return jsonb_build_object('status', 'paid', 'order', current_order.order_data);
    end if;

    if current_order.payment_method <> 'Paystack Online (GHS)'
        or current_order.payment_ref <> p_reference
        or current_order.amount_pesewas <> p_amount
        or current_order.currency <> p_currency
        or lower(current_order.customer_email) <> lower(p_email)
        or (p_metadata_order_id is not null and p_metadata_order_id <> current_order.id)
    then
        next_order := current_order.order_data || jsonb_build_object(
            'paymentStatus', 'verification_mismatch',
            'updatedAt', now()
        );
        update public.orders
        set payment_status = 'verification_mismatch',
            updated_at = now(),
            order_data = next_order
        where id = current_order.id;

        return jsonb_build_object('status', 'review', 'order', next_order);
    end if;

    next_order := current_order.order_data || jsonb_build_object(
        'paymentStatus', 'paid',
        'status', 'Payment Confirmed',
        'statusCode', 'confirmed',
        'updatedAt', now()
    );
    update public.orders
    set payment_status = 'paid',
        status_code = 'confirmed',
        updated_at = now(),
        order_data = next_order
    where id = current_order.id;

    return jsonb_build_object('status', 'paid', 'order', next_order);
end;
$$;

revoke all on function public.mark_paystack_order_paid(text, text, integer, text, text, text)
    from public, anon, authenticated;
grant execute on function public.mark_paystack_order_paid(text, text, integer, text, text, text)
    to service_role;

create or replace function public.update_store_order_status(
    p_order_id text,
    p_status_code text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    current_order public.orders%rowtype;
    next_status text;
    next_order jsonb;
begin
    next_status := case p_status_code
        when 'payment_pending' then 'Awaiting Paystack payment'
        when 'placed' then 'Order Placed (Pay on Delivery)'
        when 'confirmed' then 'Payment Confirmed'
        when 'crafting' then 'Studio Crafting'
        when 'transit' then 'In Transit / Out for Delivery'
        when 'delivered' then 'Delivered'
        else null
    end;

    if next_status is null then
        raise exception 'The order status is invalid';
    end if;

    select * into current_order
    from public.orders
    where id = p_order_id
    for update;

    if not found then
        raise exception 'The order could not be found';
    end if;

    if current_order.payment_method = 'Paystack Online (GHS)'
        and current_order.payment_status <> 'paid'
        and p_status_code <> 'payment_pending'
    then
        raise exception 'Paystack must verify payment before this order can be advanced';
    end if;

    next_order := current_order.order_data || jsonb_build_object(
        'statusCode', p_status_code,
        'status', next_status,
        'updatedAt', now()
    );
    if current_order.payment_method = 'Direct MoMo Transfer'
        and p_status_code = 'confirmed'
    then
        next_order := next_order || jsonb_build_object('paymentStatus', 'paid');
    end if;

    update public.orders
    set status_code = p_status_code,
        payment_status = next_order->>'paymentStatus',
        updated_at = now(),
        order_data = next_order
    where id = current_order.id;

    return next_order;
end;
$$;

revoke all on function public.update_store_order_status(text, text)
    from public, anon, authenticated;
grant execute on function public.update_store_order_status(text, text)
    to service_role;
