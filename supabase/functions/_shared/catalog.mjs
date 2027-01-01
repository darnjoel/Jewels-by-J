"use strict";

const PRODUCTS = Object.freeze({
  p1: {
    title: "Jerrilyn Duo Butterfly Nameplates",
    price: 60,
    image: "images/jerrilyn.jpg",
    options: ['16"', '18"', '20"'],
  },
  p2: {
    title: "Moesha Royal Rose Cuban Nameplate",
    price: 60,
    image: "images/moesha.jpg",
    options: ['18"', '20"', '22"'],
  },
  p3: {
    title: "Custom Butterfly Trio Nameplates",
    price: 60,
    image: "images/hand.jpg",
    options: ['16"', '18"', '20"'],
  },
  p4: {
    title: "Kimberly Signature Script Necklace",
    price: 60,
    image: "images/kimberry.jpg",
    options: ['16"', '18"'],
  },
  p5: {
    title: "Regina Butterfly Charm Script Necklace",
    price: 60,
    image: "images/regina.jpg",
    options: ['16"', '18"', '20"'],
  },
  p6: {
    title: "Golden Initial 'A' Pendant",
    price: 60,
    image: "images/A1.jpg",
    options: ['16"', '18"'],
  },
  p7: {
    title: "Butterfly Monogram Initial Pendant",
    price: 60,
    image: "images/A2.jpg",
    options: ['16"', '18"'],
  },
  p8: {
    title: "Selorm Custom Silver Cuban ID Bracelet",
    price: 60,
    image: "images/B1.jpg",
    options: ['7.0"', '7.5"', '8.0"'],
  },
  p9: {
    title: "Dual Initial Gold Figaro Bracelet",
    price: 60,
    image: "images/B2.jpg",
    options: ['6.5"', '7.0"', '7.5"'],
  },
  p10: {
    title: "Custom Nameplate Gold Rope Chain Bracelet",
    price: 60,
    image: "images/C1.jpg",
    options: ['6.5"', '7.0"', '7.5"'],
  },
  p11: {
    title: "Butterfly Charm Duo Gold ID Bracelet",
    price: 60,
    image: "images/C2.jpg",
    options: ['6.5"', '7.0"'],
  },
  p12: {
    title: "Luxury Rose Gold Engagement Ring Box",
    price: 180,
    image: "images/box.jpg",
    options: ["Standard Ring Box", "Luxury Gift Packaging"],
  },
  p13: {
    title: "Velvet Heirloom Keepsake Presentation Box",
    price: 195,
    image: "images/ggift.jpg",
    options: ["Standard Edition", "Personalized Monogram Plaque"],
  },
  p14: {
    title: "Empress Golden Heart Charm Necklace",
    price: 60,
    image: "images/heart.jpg",
    options: ['16"', '18"', '20"'],
  },
  p15: {
    title: "Nam Personalized Script Pendant",
    price: 60,
    image: "images/nam.jpg",
    options: ['16"', '18"'],
  },
  p16: {
    title: "Jan Dual Tone Custom Script Necklace",
    price: 60,
    image: "images/jan.jpg",
    options: ['16"', '18"', '20"'],
  },
  p17: {
    title: "Golden Brilliance Signature Cuban Chain",
    price: 60,
    image: "images/bri.jpg",
    options: ['18"', '20"', '22"'],
  },
  p18: {
    title: "Bet Custom Script Fine Chain",
    price: 60,
    image: "images/bet.jpg",
    options: ['16"', '18"'],
  },
  p19: {
    title: "Empress Regal Monogram Chain",
    price: 60,
    image: "images/emp.jpg",
    options: ['16"', '18"', '20"'],
  },
  p20: {
    title: "New Arrival Signature Collection",
    price: 60,
    image: "images/new1.jpg",
    options: ['16"', '18"', '20"'],
  },
  p21: {
    title: "Cat Initial Gold Layered Pendant",
    price: 60,
    image: "images/cat.jpg",
    options: ['16"', '18"'],
  },
});

const DEFAULT_CUSTOM_BASE_PRICE = 60;
const CUSTOM_CHAINS = Object.freeze({ cable: 0, figaro: 30, cuban: 50 });
const CUSTOM_CHARMS = Object.freeze({
  butterfly: 30,
  crown: 30,
  heart: 20,
  star: 20,
  none: 0,
});
const CUSTOM_FONTS = new Set(["calligraphy", "gothic", "serif", "cursive"]);
const CUSTOM_METALS = new Set(["gold", "silver", "rosegold"]);
const CUSTOM_LENGTHS = new Set([
  '14" (Choker)',
  '16" (Standard)',
  '18" (Princess)',
  '20" (Matinee)',
]);
const DELIVERY_REGIONS = Object.freeze({
  "accra-std": "Greater Accra Central (Standard)",
  "accra-exp": "Greater Accra Express (Same-Day)",
  tema: "Tema / Kasoa / Outskirts",
  kumasi: "Kumasi & Ashanti Region",
  regional: "Central, Western, Eastern, Volta",
  northern: "Northern & Upper Regions",
});

class CheckoutError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "CheckoutError";
    this.code = code;
  }
}

function validateCustomer(customer) {
  if (!customer || typeof customer !== "object" || Array.isArray(customer)) {
    throw new CheckoutError(
      "invalid-argument",
      "Enter your contact and delivery details.",
    );
  }

  const name = typeof customer.name === "string" ? customer.name.trim() : "";
  const phone = typeof customer.phone === "string" ? customer.phone.trim() : "";
  const email = typeof customer.email === "string"
    ? customer.email.trim().toLowerCase()
    : "";
  const address = typeof customer.address === "string"
    ? customer.address.trim()
    : "";
  const notes = typeof customer.notes === "string" ? customer.notes.trim() : "";

  if (name.length < 2 || name.length > 100) {
    throw new CheckoutError("invalid-argument", "Enter a valid name.");
  }
  if (phone.length < 6 || phone.length > 30) {
    throw new CheckoutError("invalid-argument", "Enter a valid phone number.");
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new CheckoutError("invalid-argument", "Enter a valid email address.");
  }
  if (address.length < 3 || address.length > 300) {
    throw new CheckoutError(
      "invalid-argument",
      "Enter a valid delivery address.",
    );
  }
  if (notes.length > 500) {
    throw new CheckoutError(
      "invalid-argument",
      "Special requests must be 500 characters or fewer.",
    );
  }

  return { name, phone, email, address, notes };
}

function normalizeCustomItem(item, customBasePrice = DEFAULT_CUSTOM_BASE_PRICE) {
  const design = item.customDesign;
  if (!design || typeof design !== "object" || Array.isArray(design)) {
    throw new CheckoutError(
      "invalid-argument",
      "Remove and re-add your custom piece before checkout.",
    );
  }

  const text = typeof design.text === "string" ? design.text.trim() : "";
  if (!/^[a-zA-Z0-9 ]{1,20}$/.test(text)) {
    throw new CheckoutError(
      "invalid-argument",
      "Custom piece text must be 1–20 letters, numbers, or spaces.",
    );
  }
  if (
    !CUSTOM_FONTS.has(design.font) || !CUSTOM_METALS.has(design.metal) ||
    !Object.hasOwn(CUSTOM_CHAINS, design.chain) ||
    !Object.hasOwn(CUSTOM_CHARMS, design.charm) ||
    !CUSTOM_LENGTHS.has(design.length)
  ) {
    throw new CheckoutError(
      "invalid-argument",
      "One of your custom piece options is invalid.",
    );
  }

  const basePrice = Number.isFinite(Number(customBasePrice)) && Number(customBasePrice) > 0
    ? Number(customBasePrice)
    : DEFAULT_CUSTOM_BASE_PRICE;
  const price = Math.round((basePrice + CUSTOM_CHAINS[design.chain] + CUSTOM_CHARMS[design.charm]) * 100) / 100;
  const metalName = {
    gold: "18K Gold Vermeil",
    silver: "925 Sterling Silver",
    rosegold: "Rose Gold Lustre",
  }[design.metal];
  const fontName = {
    calligraphy: "Calligraphy Royal Script",
    gothic: "Old English Gothic",
    serif: "Modern Serif Luxe",
    cursive: "Chic Cursive",
  }[design.font];
  const chainName = {
    cable: "Dainty Cable Chain",
    figaro: "Italian Figaro Chain",
    cuban: "Bold Cuban Curb Chain",
  }[design.chain];
  const charmName = {
    butterfly: "Butterfly Emblem",
    crown: "Royal Crown",
    heart: "Sweet Heart",
    star: "Celestial Star",
    none: "None",
  }[design.charm];

  return {
    id: "custom",
    title: `Custom Nameplate: "${text}"`,
    price,
    option:
      `${metalName} | ${fontName} | ${chainName} (${design.length}) | Charm: ${charmName}`,
    qty: 1,
    img: design.metal === "silver" ? "images/B1.jpg" : "images/jerrilyn.jpg",
    customDesign: {
      text,
      font: design.font,
      metal: design.metal,
      chain: design.chain,
      length: design.length,
      charm: design.charm,
    },
  };
}

function normalizeItems(items, catalogOverrides = {}) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
    throw new CheckoutError(
      "invalid-argument",
      "Your bag is empty or contains too many different items.",
    );
  }

  const productMap = catalogOverrides.products || PRODUCTS;
  const customBasePrice = catalogOverrides.customBasePrice ?? DEFAULT_CUSTOM_BASE_PRICE;

  return items.map((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new CheckoutError("invalid-argument", "A cart item is invalid.");
    }
    const qty = item.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
      throw new CheckoutError(
        "invalid-argument",
        "Each item quantity must be between 1 and 10.",
      );
    }

    if (typeof item.id === "string" && item.id.startsWith("custom-")) {
      if (qty !== 1) {
        throw new CheckoutError(
          "invalid-argument",
          "Custom pieces must be ordered one at a time.",
        );
      }
      return normalizeCustomItem(item, customBasePrice);
    }

    const product =
      typeof item.id === "string" && Object.hasOwn(productMap, item.id)
        ? productMap[item.id]
        : null;
    if (!product || product.inStock === false || !product.options.includes(item.option)) {
      throw new CheckoutError(
        "invalid-argument",
        "A product or selected option is no longer available.",
      );
    }

    return {
      id: item.id,
      title: product.title,
      price: Number(product.price),
      option: item.option,
      qty,
      img: product.image || product.img || "images/jerrilyn.jpg",
    };
  });
}

function normalizeCheckoutRequest(data, catalogOverrides = {}) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new CheckoutError(
      "invalid-argument",
      "Checkout details are missing.",
    );
  }

  const customer = validateCustomer(data.customer);
  const items = normalizeItems(data.items, catalogOverrides);
  const region = data.region;
  if (typeof region !== "string" || !Object.hasOwn(DELIVERY_REGIONS, region)) {
    throw new CheckoutError(
      "invalid-argument",
      "Select a valid delivery region.",
    );
  }

  const subtotalPesewas = items.reduce(
    (sum, item) => sum + Math.round(Number(item.price) * 100) * item.qty,
    0,
  );
  if (!Number.isSafeInteger(subtotalPesewas) || subtotalPesewas < 1) {
    throw new CheckoutError("invalid-argument", "The order amount is invalid.");
  }

  return {
    customer,
    items,
    region,
    regionName: DELIVERY_REGIONS[region],
    subtotalPesewas,
    subtotal: subtotalPesewas / 100,
  };
}

export {
  CheckoutError,
  DEFAULT_CUSTOM_BASE_PRICE,
  DELIVERY_REGIONS,
  normalizeCheckoutRequest,
  PRODUCTS,
};
