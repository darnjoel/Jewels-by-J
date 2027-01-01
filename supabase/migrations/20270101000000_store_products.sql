-- Live store catalog & custom studio base price stored in Postgres.
-- Public can read current prices; only verified admins (via store-api service_role) can modify them.
create table if not exists public.store_products (
    id text primary key,
    title text not null,
    category text not null,
    category_name text not null,
    price numeric(10, 2) not null check (price > 0),
    original_price numeric(10, 2),
    metal text not null default '',
    badge text not null default '',
    badge_type text not null default '',
    status text not null default 'available' check (status in ('available', 'unavailable')),
    in_stock boolean not null default true,
    options jsonb not null default '[]'::jsonb,
    description text not null default '',
    img text not null default 'images/jerrilyn.jpg',
    is_new boolean not null default false,
    sort_order integer not null default 100,
    updated_at timestamptz not null default now()
);

alter table public.store_products enable row level security;

revoke all on table public.store_products from anon, authenticated;
grant select on table public.store_products to anon, authenticated;
grant all on table public.store_products to service_role;

drop policy if exists "Public can read store catalog" on public.store_products;
create policy "Public can read store catalog"
    on public.store_products
    for select
    to anon, authenticated
    using (true);

-- Seed Custom Jewelry Studio base price (GH₵ 60.00) and default catalog items.
insert into public.store_products (id, title, category, category_name, price, original_price, metal, badge, badge_type, status, in_stock, options, description, img, is_new, sort_order)
values
    ('custom-base', 'Custom Jewelry Studio Base Price', 'custom', 'Custom Jewelry', 60.00, null, 'Custom Handcrafted', '', '', 'available', true, '[]'::jsonb, 'Base price for custom pieces in the Custom Jewelry Studio.', 'images/jerrilyn.jpg', false, 0),
    ('p1', 'Jerrilyn Duo Butterfly Nameplates', 'necklaces', 'Nameplate Necklaces', 60.00, null, 'Sterling Silver & 18k Gold Plated', 'Bestseller', 'bestseller', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Custom duo nameplate necklaces in classic cursive calligraphy script, crowned with radiant butterfly accent charms. Handcrafted in luminous 18k gold plate and 925 sterling silver.', 'images/jerrilyn.jpg', false, 1),
    ('p2', 'Moesha Royal Rose Cuban Nameplate', 'necklaces', 'Nameplate Necklaces', 60.00, null, '18k Heavy Gold Vermeil / Cuban Chain', 'Bestseller', 'bestseller', 'available', true, '["18\"","20\"","22\""]'::jsonb, 'A commanding statement piece pairing a bold Cuban curb chain with a custom cursive nameplate, adorned with a royal crown, rose motif, and heart accent.', 'images/moesha.jpg', false, 2),
    ('p3', 'Custom Butterfly Trio Nameplates', 'necklaces', 'Nameplate Necklaces', 60.00, null, '14k Gold Vermeil / Cable Chain', 'New', 'sale', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Handcrafted trio of personalized cursive nameplates featuring cutout butterfly accents that catch light at every angle.', 'images/hand.jpg', true, 3),
    ('p4', 'Kimberly Signature Script Necklace', 'necklaces', 'Nameplate Necklaces', 60.00, null, '18k Gold Plated / Fine Link Chain', 'Classic', 'custom', 'available', true, '["16\"","18\""]'::jsonb, 'Clean, timeless cursive script crafted with silky rounded edges and mirror polish. An everyday luxury essential created for effortless layering.', 'images/kimberry.jpg', false, 4),
    ('p5', 'Regina Butterfly Charm Script Necklace', 'necklaces', 'Nameplate Necklaces', 60.00, null, '18k Gold Plated / Stylized Cursive', 'Popular', 'bestseller', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Custom stylized calligraphy script paired with a delicate gold butterfly charm at the end flourish. A sweet and personal everyday treasure.', 'images/regina.jpg', false, 5),
    ('p6', 'Golden Initial ''A'' Pendant', 'necklaces', 'Initial Pendants', 60.00, null, '14k Gold Vermeil / Cable Chain', 'Popular', 'bestseller', 'available', true, '["16\"","18\""]'::jsonb, 'A sleek cable chain necklace suspending a solid gold initial charm — a minimalist, personal emblem cast individually and finished by hand.', 'images/A1.jpg', false, 6),
    ('p7', 'Butterfly Monogram Initial Pendant', 'necklaces', 'Initial Pendants', 60.00, null, '14k Gold Vermeil / Letter Charm', 'New', 'sale', 'available', true, '["16\"","18\""]'::jsonb, 'A whimsical combination of an elegant serif initial charm and a delicate fluttering butterfly silhouette, draped along the collarbone.', 'images/A2.jpg', true, 7),
    ('p8', 'Selorm Custom Silver Cuban ID Bracelet', 'bracelets', 'Bracelets & Bangles', 60.00, null, '925 Sterling Silver / Heavy Cuban Link', 'Bestseller', 'bestseller', 'available', true, '["7.0\"","7.5\"","8.0\""]'::jsonb, 'A striking sterling silver Cuban ID bracelet with custom precision engraving. Bold, substantial weight and mirror luster for statement styling.', 'images/B1.jpg', false, 8),
    ('p9', 'Dual Initial Gold Figaro Bracelet', 'bracelets', 'Bracelets & Bangles', 60.00, null, '18k Gold Plated Figaro Chain', 'Popular', 'bestseller', 'available', true, '["6.5\"","7.0\"","7.5\""]'::jsonb, 'Classic Italian Figaro chain design enriched with twin custom initial charms, secured with a seamless lobster clasp.', 'images/B2.jpg', false, 9),
    ('p10', 'Custom Nameplate Gold Rope Chain Bracelet', 'bracelets', 'Bracelets & Bangles', 60.00, null, '18k Gold Vermeil / Diamond-Cut Rope', 'Custom', 'custom', 'available', true, '["6.5\"","7.0\"","7.5\""]'::jsonb, 'Diamond-cut rope chain with a personalized nameplate plate in radiant gold. Catches light dynamically with every wrist movement.', 'images/C1.jpg', false, 10),
    ('p11', 'Butterfly Charm Duo Gold ID Bracelet', 'bracelets', 'Bracelets & Bangles', 60.00, null, '18k Gold Plated / Dainty Link', 'New', 'sale', 'available', true, '["6.5\"","7.0\""]'::jsonb, 'Delicate and charming duo butterfly accent bracelet with a sleek engraved center bar, perfect for stacking or solo wear.', 'images/C2.jpg', true, 11),
    ('p12', 'Luxury Rose Gold Engagement Ring Box', 'giftsets', 'Gift Sets & Keepsakes', 180.00, null, 'Premium Leatherette & Soft Velvet', 'Gift Idea', 'custom', 'available', true, '["Standard Ring Box","Luxury Gift Packaging"]'::jsonb, 'Luxury handcrafted rose gold presentation box lined with plush midnight velvet, designed for unforgettable proposals and keepsake storage.', 'images/box.jpg', false, 12),
    ('p13', 'Velvet Heirloom Keepsake Presentation Box', 'giftsets', 'Gift Sets & Keepsakes', 195.00, null, 'Deep Emerald Velvet / Gold Clasp', 'Luxury', 'bestseller', 'available', true, '["Standard Edition","Personalized Monogram Plaque"]'::jsonb, 'An heirloom-quality jewelry presentation case crafted in sumptuous velvet with brass accents, ensuring your jewelry is preserved with reverence.', 'images/ggift.jpg', false, 13),
    ('p14', 'Empress Golden Heart Charm Necklace', 'necklaces', 'Nameplate Necklaces', 60.00, null, '18k Gold Plated / Heart Motif', 'Romantic', 'sale', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Lustrous puffed heart pendant etched with delicate filigree details on a fine shimmer chain, representing love and grace.', 'images/heart.jpg', false, 14),
    ('p15', 'Nam Personalized Script Pendant', 'necklaces', 'Nameplate Necklaces', 60.00, null, '14k Gold Vermeil / Fine Link', 'Custom', 'custom', 'available', true, '["16\"","18\""]'::jsonb, 'Flowing cursive script pendant customized to your chosen name, polished to a liquid shine for timeless daily elegance.', 'images/nam.jpg', false, 15),
    ('p16', 'Jan Dual Tone Custom Script Necklace', 'necklaces', 'Nameplate Necklaces', 60.00, null, '18k Yellow Gold & Rhodium Silver', 'Dual Tone', 'bestseller', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Innovative two-tone custom calligraphy necklace bringing together the warmth of gold and crisp brilliance of silver.', 'images/jan.jpg', false, 16),
    ('p17', 'Golden Brilliance Signature Cuban Chain', 'necklaces', 'Chains & Pendants', 60.00, null, 'Heavy 18k Gold Vermeil / 6mm Cuban', 'Bold', 'bestseller', 'available', true, '["18\"","20\"","22\""]'::jsonb, 'A bold, solid 6mm Miami Cuban link chain designed to make an unforgettable statement alone or layered with custom pendants.', 'images/bri.jpg', false, 17),
    ('p18', 'Bet Custom Script Fine Chain', 'necklaces', 'Nameplate Necklaces', 60.00, null, '18k Gold Plated / Ultra-fine Link', 'Custom', 'custom', 'available', true, '["16\"","18\""]'::jsonb, 'Delicate, whisper-light chain suspending your personalized name flourish, engineered for effortless comfort 24/7.', 'images/bet.jpg', false, 18),
    ('p19', 'Empress Regal Monogram Chain', 'necklaces', 'Initial Pendants', 60.00, null, '14k Gold Vermeil / Crown Emblem', 'Signature', 'bestseller', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Royal crown emblem poised gracefully atop your custom monogram initial, embodying poise, pride, and distinction.', 'images/emp.jpg', false, 19),
    ('p20', 'New Arrival Signature Collection', 'necklaces', 'Curated Sets', 60.00, null, '18k Gold Vermeil / Layered Links', 'New Drop', 'sale', 'available', true, '["16\"","18\"","20\""]'::jsonb, 'Fresh from the studio — our latest multi-chain curation featuring harmonized lengths and subtle charm drops.', 'images/new1.jpg', true, 20),
    ('p21', 'Cat Initial Gold Layered Pendant', 'necklaces', 'Initial Pendants', 60.00, null, '14k Gold Plated / Cable Chain', 'Dainty', 'custom', 'available', true, '["16\"","18\""]'::jsonb, 'Sweet, dainty initial pendant with rounded bevel edges designed for minimalist beauty and effortless everyday wear.', 'images/cat.jpg', false, 21)
on conflict (id) do nothing;
