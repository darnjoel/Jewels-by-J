import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
  normalizeCheckoutRequest,
  PRODUCTS,
} from "../functions/_shared/catalog.mjs";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

test("trusted Supabase catalog matches storefront product IDs, prices, images, and options", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const start = app.indexOf("const INITIAL_PRODUCTS = [");
  assert.notEqual(start, -1);
  const arrayStart = app.indexOf("[", start);
  const arrayEnd = app.indexOf("\n];", arrayStart);
  assert.notEqual(arrayEnd, -1);
  const storefront = JSON.parse(JSON.stringify(
    vm.runInNewContext(`(${app.slice(arrayStart, arrayEnd + 2)})`),
  ));

  assert.equal(storefront.length, Object.keys(PRODUCTS).length);
  for (const product of storefront) {
    assert.deepEqual(
      {
        title: PRODUCTS[product.id]?.title,
        price: PRODUCTS[product.id]?.price,
        image: PRODUCTS[product.id]?.image,
        options: PRODUCTS[product.id]?.options,
      },
      {
        title: product.title,
        price: product.price,
        image: product.img,
        options: product.options,
      },
      `${product.id} backend catalog mismatch`,
    );
  }
});

test("server-side totals ignore browser-supplied prices and product names", () => {
  const checkout = normalizeCheckoutRequest({
    customer: {
      name: "Ama Serwaa",
      phone: "+233 54 123 4567",
      email: "ama@example.com",
      address: "East Legon, Accra",
    },
    region: "accra-std",
    items: [{ id: "p1", option: '18"', qty: 2, price: 0, title: "tampered" }],
  });

  assert.equal(checkout.subtotal, 120);
  assert.equal(checkout.subtotalPesewas, 12000);
  assert.equal(checkout.items[0].title, PRODUCTS.p1.title);
});

test("invalid products, options, and delivery regions are rejected", () => {
  const customer = {
    name: "Ama Serwaa",
    phone: "+233 54 123 4567",
    email: "ama@example.com",
    address: "East Legon, Accra",
  };
  for (
    const items of [
      [{ id: "unknown", option: "x", qty: 1 }],
      [{ id: "p1", option: "not-an-option", qty: 1 }],
    ]
  ) {
    assert.throws(() =>
      normalizeCheckoutRequest({ customer, region: "accra-std", items })
    );
  }
  assert.throws(() =>
    normalizeCheckoutRequest({
      customer,
      region: "not-a-region",
      items: [{ id: "p1", option: '16"', qty: 1 }],
    })
  );
});

test("browser SDK is Supabase-only and database migration denies direct order access", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const migration = fs.readFileSync(
    path.join(
      root,
      "supabase",
      "migrations",
      "20261215000000_initial_store.sql",
    ),
    "utf8",
  );

  assert.match(html, /@supabase\/supabase-js/);
  assert.doesNotMatch(html, /firebasejs|gstatic\.com\/firebase/i);
  assert.doesNotMatch(app, /firebase|firestore/i);
  assert.match(
    migration,
    /alter table public\.orders enable row level security/i,
  );
  assert.match(
    migration,
    /revoke all on table public\.orders from anon, authenticated/i,
  );
  assert.match(migration, /grant all on table public\.orders to service_role/i);
});

test("store administrators are enforced in Postgres and never trusted from browser storage", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const adminMigration = fs.readFileSync(
    path.join(
      root,
      "supabase",
      "migrations",
      "20261230000000_store_admins.sql",
    ),
    "utf8",
  );
  const backend = fs.readFileSync(
    path.join(root, "supabase", "functions", "_shared", "backend.ts"),
    "utf8",
  );

  assert.match(
    adminMigration,
    /create table if not exists public\.store_admins/i,
  );
  assert.match(
    adminMigration,
    /'mensahjerrilyn@gmail\.com',\s*'Jerrilyn Mensah',\s*'owner',\s*true/i,
  );
  assert.match(
    adminMigration,
    /alter table public\.store_admins enable row level security/i,
  );
  assert.match(
    adminMigration,
    /revoke all on table public\.store_admins from anon, authenticated/i,
  );
  assert.match(backend, /\.from\("store_admins"\)/i);
  assert.doesNotMatch(app, /OWNER_EMAIL\s*=/);
  assert.doesNotMatch(app, /localStorage\.setItem\("j_user"/);
});

test("checkout honors admin-updated product and custom base prices from database overrides", () => {
  const checkout = normalizeCheckoutRequest(
    {
      customer: {
        name: "Ama Serwaa",
        phone: "+233 54 123 4567",
        email: "ama@example.com",
        address: "East Legon, Accra",
      },
      region: "accra-std",
      items: [
        { id: "p1", option: '16"', qty: 1, price: 999 },
        {
          id: "custom-1",
          option: "18K Gold Vermeil",
          qty: 1,
          price: 999,
          customDesign: {
            text: "Ama",
            font: "calligraphy",
            metal: "gold",
            chain: "cable",
            length: '16" (Standard)',
            charm: "none",
          },
        },
      ],
    },
    {
      customBasePrice: 75,
      products: {
        ...PRODUCTS,
        p1: { ...PRODUCTS.p1, price: 85, inStock: true },
      },
    },
  );

  assert.equal(checkout.items[0].price, 85);
  assert.equal(checkout.items[1].price, 75);
  assert.equal(checkout.subtotal, 160);
  assert.equal(checkout.subtotalPesewas, 16000);
});
