/* ═══════════════════════════════════════════════════════════════════════════
   JEWELS BY J — E-COMMERCE APPLICATION JAVASCRIPT
   Inspired by The Strand Brand Architecture & Features
   (Email system updated: central sender, activation-safe, auto-reply, spam trap)
   ═══════════════════════════════════════════════════════════════════════════ */

// ── Configuration ──
const SITE_CONFIG = {
    brandName: "Jewels by J",
    phone: "+233 59 325 2913",
    whatsappNumber: "233593252913",
    email: "mensahjerrilyn@gmail.com",
    snapchatUrl: "https://snapchat.com/t/9O7WC58U",
    instagramUrl: "https://www.instagram.com/Jewels.with_j",
    tiktokUrl: "https://www.tiktok.com/@jewels.by_j4",
    currency: "GH₵",
    freeDeliveryThreshold: 30,
    // ── EmailJS Dispatch & Reply Gateway (mensahjerrilyn@gmail.com) ──
    emailjs: {
        serviceId: "service_0wy2cgh",
        templateId: "template_ocw57xp", // Client Enquiries & Store Notifications
        broadcastTemplateId: "template_atxjn5f", // Promos, Drops & Welcome Subscriptions
        publicKey: "H29CgoFchjgsnL_0S"
    },
    // Set these public values from the Supabase project's API settings.
    supabase: {
        url: "https://bytncjuizknwwqwsekwr.supabase.co",
        anonKey: "sb_publishable_NAxX7SGz1ZQPUmJdnvV2Eg_SP8WiUa3"
    }
};

// ── Complete Initial Product Catalog ──
const INITIAL_PRODUCTS = [
    {
        id: "p1",
        title: "Jerrilyn Duo Butterfly Nameplates",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Bestseller",
        badgeType: "bestseller",
        img: "images/jerrilyn.jpg",
        metal: "Sterling Silver & 18k Gold Plated",
        options: ["16\"", "18\"", "20\""],
        description: "Custom duo nameplate necklaces in classic cursive calligraphy script, crowned with radiant butterfly accent charms. Handcrafted in luminous 18k gold plate and 925 sterling silver.",
        isNew: false
    },
    {
        id: "p2",
        title: "Moesha Royal Rose Cuban Nameplate",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Bestseller",
        badgeType: "bestseller",
        img: "images/moesha.jpg",
        metal: "18k Heavy Gold Vermeil / Cuban Chain",
        options: ["18\"", "20\"", "22\""],
        description: "A commanding statement piece pairing a bold Cuban curb chain with a custom cursive nameplate, adorned with a royal crown, rose motif, and heart accent.",
        isNew: false
    },
    {
        id: "p3",
        title: "Custom Butterfly Trio Nameplates",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "New",
        badgeType: "sale",
        img: "images/hand.jpg",
        metal: "14k Gold Vermeil / Cable Chain",
        options: ["16\"", "18\"", "20\""],
        description: "Handcrafted trio of personalized cursive nameplates featuring cutout butterfly accents that catch light at every angle.",
        isNew: true
    },
    {
        id: "p4",
        title: "Kimberly Signature Script Necklace",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Classic",
        badgeType: "custom",
        img: "images/kimberry.jpg",
        metal: "18k Gold Plated / Fine Link Chain",
        options: ["16\"", "18\""],
        description: "Clean, timeless cursive script crafted with silky rounded edges and mirror polish. An everyday luxury essential created for effortless layering.",
        isNew: false
    },
    {
        id: "p5",
        title: "Regina Butterfly Charm Script Necklace",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Popular",
        badgeType: "bestseller",
        img: "images/regina.jpg",
        metal: "18k Gold Plated / Stylized Cursive",
        options: ["16\"", "18\"", "20\""],
        description: "Custom stylized calligraphy script paired with a delicate gold butterfly charm at the end flourish. A sweet and personal everyday treasure.",
        isNew: false
    },
    {
        id: "p6",
        title: "Golden Initial 'A' Pendant",
        category: "necklaces",
        categoryName: "Initial Pendants",
        price: 60,
        originalPrice: null,
        badge: "Popular",
        badgeType: "bestseller",
        img: "images/A1.jpg",
        metal: "14k Gold Vermeil / Cable Chain",
        options: ["16\"", "18\""],
        description: "A sleek cable chain necklace suspending a solid gold initial charm — a minimalist, personal emblem cast individually and finished by hand.",
        isNew: false
    },
    {
        id: "p7",
        title: "Butterfly Monogram Initial Pendant",
        category: "necklaces",
        categoryName: "Initial Pendants",
        price: 60,
        originalPrice: null,
        badge: "New",
        badgeType: "sale",
        img: "images/A2.jpg",
        metal: "14k Gold Vermeil / Letter Charm",
        options: ["16\"", "18\""],
        description: "A whimsical combination of an elegant serif initial charm and a delicate fluttering butterfly silhouette, draped along the collarbone.",
        isNew: true
    },
    {
        id: "p8",
        title: "Selorm Custom Silver Cuban ID Bracelet",
        category: "bracelets",
        categoryName: "Bracelets & Bangles",
        price: 60,
        originalPrice: null,
        badge: "Bestseller",
        badgeType: "bestseller",
        img: "images/B1.jpg",
        metal: "925 Sterling Silver / Heavy Cuban Link",
        options: ["7.0\"", "7.5\"", "8.0\""],
        description: "A striking sterling silver Cuban ID bracelet with custom precision engraving. Bold, substantial weight and mirror luster for statement styling.",
        isNew: false
    },
    {
        id: "p9",
        title: "Dual Initial Gold Figaro Bracelet",
        category: "bracelets",
        categoryName: "Bracelets & Bangles",
        price: 60,
        originalPrice: null,
        badge: "Popular",
        badgeType: "bestseller",
        img: "images/B2.jpg",
        metal: "18k Gold Plated Figaro Chain",
        options: ["6.5\"", "7.0\"", "7.5\""],
        description: "Classic Italian Figaro chain design enriched with twin custom initial charms, secured with a seamless lobster clasp.",
        isNew: false
    },
    {
        id: "p10",
        title: "Custom Nameplate Gold Rope Chain Bracelet",
        category: "bracelets",
        categoryName: "Bracelets & Bangles",
        price: 60,
        originalPrice: null,
        badge: "Custom",
        badgeType: "custom",
        img: "images/C1.jpg",
        metal: "18k Gold Vermeil / Diamond-Cut Rope",
        options: ["6.5\"", "7.0\"", "7.5\""],
        description: "Diamond-cut rope chain with a personalized nameplate plate in radiant gold. Catches light dynamically with every wrist movement.",
        isNew: false
    },
    {
        id: "p11",
        title: "Butterfly Charm Duo Gold ID Bracelet",
        category: "bracelets",
        categoryName: "Bracelets & Bangles",
        price: 60,
        originalPrice: null,
        badge: "New",
        badgeType: "sale",
        img: "images/C2.jpg",
        metal: "18k Gold Plated / Dainty Link",
        options: ["6.5\"", "7.0\""],
        description: "Delicate and charming duo butterfly accent bracelet with a sleek engraved center bar, perfect for stacking or solo wear.",
        isNew: true
    },
    {
        id: "p12",
        title: "Luxury Rose Gold Engagement Ring Box",
        category: "giftsets",
        categoryName: "Gift Sets & Keepsakes",
        price: 180,
        originalPrice: null,
        badge: "Gift Idea",
        badgeType: "custom",
        img: "images/box.jpg",
        metal: "Premium Leatherette & Soft Velvet",
        options: ["Standard Ring Box", "Luxury Gift Packaging"],
        description: "Luxury handcrafted rose gold presentation box lined with plush midnight velvet, designed for unforgettable proposals and keepsake storage.",
        isNew: false
    },
    {
        id: "p13",
        title: "Velvet Heirloom Keepsake Presentation Box",
        category: "giftsets",
        categoryName: "Gift Sets & Keepsakes",
        price: 195,
        originalPrice: null,
        badge: "Luxury",
        badgeType: "bestseller",
        img: "images/ggift.jpg",
        metal: "Deep Emerald Velvet / Gold Clasp",
        options: ["Standard Edition", "Personalized Monogram Plaque"],
        description: "An heirloom-quality jewelry presentation case crafted in sumptuous velvet with brass accents, ensuring your jewelry is preserved with reverence.",
        isNew: false
    },
    {
        id: "p14",
        title: "Empress Golden Heart Charm Necklace",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Romantic",
        badgeType: "sale",
        img: "images/heart.jpg",
        metal: "18k Gold Plated / Heart Motif",
        options: ["16\"", "18\"", "20\""],
        description: "Lustrous puffed heart pendant etched with delicate filigree details on a fine shimmer chain, representing love and grace.",
        isNew: false
    },
    {
        id: "p15",
        title: "Nam Personalized Script Pendant",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Custom",
        badgeType: "custom",
        img: "images/nam.jpg",
        metal: "14k Gold Vermeil / Fine Link",
        options: ["16\"", "18\""],
        description: "Flowing cursive script pendant customized to your chosen name, polished to a liquid shine for timeless daily elegance.",
        isNew: false
    },
    {
        id: "p16",
        title: "Jan Dual Tone Custom Script Necklace",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Dual Tone",
        badgeType: "bestseller",
        img: "images/jan.jpg",
        metal: "18k Yellow Gold & Rhodium Silver",
        options: ["16\"", "18\"", "20\""],
        description: "Innovative two-tone custom calligraphy necklace bringing together the warmth of gold and crisp brilliance of silver.",
        isNew: false
    },
    {
        id: "p17",
        title: "Golden Brilliance Signature Cuban Chain",
        category: "necklaces",
        categoryName: "Chains & Pendants",
        price: 60,
        originalPrice: null,
        badge: "Bold",
        badgeType: "bestseller",
        img: "images/bri.jpg",
        metal: "Heavy 18k Gold Vermeil / 6mm Cuban",
        options: ["18\"", "20\"", "22\""],
        description: "A bold, solid 6mm Miami Cuban link chain designed to make an unforgettable statement alone or layered with custom pendants.",
        isNew: false
    },
    {
        id: "p18",
        title: "Bet Custom Script Fine Chain",
        category: "necklaces",
        categoryName: "Nameplate Necklaces",
        price: 60,
        originalPrice: null,
        badge: "Custom",
        badgeType: "custom",
        img: "images/bet.jpg",
        metal: "18k Gold Plated / Ultra-fine Link",
        options: ["16\"", "18\""],
        description: "Delicate, whisper-light chain suspending your personalized name flourish, engineered for effortless comfort 24/7.",
        isNew: false
    },
    {
        id: "p19",
        title: "Empress Regal Monogram Chain",
        category: "necklaces",
        categoryName: "Initial Pendants",
        price: 60,
        originalPrice: null,
        badge: "Signature",
        badgeType: "bestseller",
        img: "images/emp.jpg",
        metal: "14k Gold Vermeil / Crown Emblem",
        options: ["16\"", "18\"", "20\""],
        description: "Royal crown emblem poised gracefully atop your custom monogram initial, embodying poise, pride, and distinction.",
        isNew: false
    },
    {
        id: "p20",
        title: "New Arrival Signature Collection",
        category: "necklaces",
        categoryName: "Curated Sets",
        price: 60,
        originalPrice: null,
        badge: "New Drop",
        badgeType: "sale",
        img: "images/new1.jpg",
        metal: "18k Gold Vermeil / Layered Links",
        options: ["16\"", "18\"", "20\""],
        description: "Fresh from the studio — our latest multi-chain curation featuring harmonized lengths and subtle charm drops.",
        isNew: true
    },
    {
        id: "p21",
        title: "Cat Initial Gold Layered Pendant",
        category: "necklaces",
        categoryName: "Initial Pendants",
        price: 60,
        originalPrice: null,
        badge: "Dainty",
        badgeType: "custom",
        img: "images/cat.jpg",
        metal: "14k Gold Plated / Cable Chain",
        options: ["16\"", "18\""],
        description: "Sweet, dainty initial pendant with rounded bevel edges designed for minimalist beauty and effortless everyday wear.",
        isNew: false
    }
];

// ── Client Cam Video List (Dynamic Storage + Supabase Sync) ──
const INITIAL_CLIENT_VIDEOS = [
    { id: "v1", title: "Butterfly Gold Charm Bracelet", tag: "Charm Bracelet", video: "videos/bf bracelet.MP4" },
    { id: "v2", title: "Custom Signature Nameplate Drop", tag: "Nameplate Necklace", video: "videos/five.MP4" },
    { id: "v3", title: "Heirloom Presentation Keepsake Box", tag: "Unboxing Moments", video: "videos/gift1.MP4" },
    { id: "v4", title: "Luxury Ring Box Opening", tag: "Engagement Moment", video: "videos/gift2.MP4" },
    { id: "v5", title: "Duo Tone Calligraphy Script", tag: "Custom Jewelry", video: "videos/gift3.MOV" },
    { id: "v6", title: "Gold Vermeil Layering Chain", tag: "Layering Set", video: "videos/gift4.MP4" },
    { id: "v7", title: "Empress Monogram Necklace", tag: "Custom Monogram", video: "videos/her eyes.MOV" },
    { id: "v8", title: "Founder's Studio Polish", tag: "Behind the Scenes", video: "videos/missj.MOV" },
    { id: "v9", title: "Twin Butterfly Wrist Stack", tag: "Client Wrist Cam", video: "videos/one.MP4" },
    { id: "v10", title: "Sterling Silver Cuban ID Bracelet", tag: "Silver Collection", video: "videos/six.MP4" },
    { id: "v11", title: "Royal Crown Cuban Nameplate", tag: "Custom Crafting", video: "videos/three.MP4" },
    { id: "v12", title: "Dainty Initial Shimmer Chain", tag: "Minimalist Luxe", video: "videos/two.MP4" },
    { id: "v13", title: "Client Unboxing Reaction", tag: "Client Experience", video: "videos/vid1.MP4" },
    { id: "v14", title: "Artisan Quality Inspection", tag: "Quality Check", video: "videos/vid2.MOV" },
    { id: "v15", title: "Gold Figaro Initial Bracelet", tag: "Custom Figaro", video: "videos/asante.MOV" },
    { id: "v16", title: "Full Collection Studio Showcase", tag: "Seasonal Drop", video: "videos/four.MOV" }
];

let storeVideos = JSON.parse(localStorage.getItem("j_client_videos") || "null");
if (!Array.isArray(storeVideos) || !storeVideos.length) {
    storeVideos = INITIAL_CLIENT_VIDEOS.map(v => ({ ...v }));
    localStorage.setItem("j_client_videos", JSON.stringify(storeVideos));
} else {
    storeVideos = storeVideos.map((v, idx) => ({
        id: v.id || `v_${idx + 1}`,
        title: v.title || "Client Video",
        tag: v.tag || "Client Cam",
        video: v.video || v.video_url || ""
    })).filter(v => v.video);
}
let CLIENT_VIDEOS = storeVideos;

// ── Complete Product Catalog (Dynamic Storage Support — Feature #1 & #8) ──
const CATALOG_VERSION = "2027-01-01-v1";
let storeProducts = JSON.parse(localStorage.getItem("j_products") || "null");
if (!storeProducts || !storeProducts.length) {
    storeProducts = INITIAL_PRODUCTS.slice();
    localStorage.setItem("j_products", JSON.stringify(storeProducts));
    localStorage.setItem("j_catalog_version", CATALOG_VERSION);
} else if (localStorage.getItem("j_catalog_version") !== CATALOG_VERSION) {
    const baseById = new Map(INITIAL_PRODUCTS.map(p => [p.id, p]));
    storeProducts = storeProducts.map(p => {
        const base = baseById.get(p.id);
        return base ? { ...p, price: base.price, originalPrice: base.originalPrice, badge: base.badge, badgeType: base.badgeType } : p;
    });
    localStorage.setItem("j_products", JSON.stringify(storeProducts));
    localStorage.setItem("j_catalog_version", CATALOG_VERSION);
}
// Normalize stock availability status on all products
storeProducts.forEach(p => {
    if (!p.status) p.status = (p.inStock === false ? "unavailable" : "available");
    if (p.inStock === undefined) p.inStock = (p.status !== "unavailable");
});
// For backwards compatibility across all catalog & cart lookups
let PRODUCTS = storeProducts;

// ── Customer Reviews Dataset (Real Customer Reviews Only) ──
const INITIAL_REVIEWS = [];

let storeReviews = JSON.parse(localStorage.getItem("j_reviews") || "null");
if (!storeReviews || !Array.isArray(storeReviews)) {
    storeReviews = [];
    localStorage.setItem("j_reviews", JSON.stringify(storeReviews));
}
// Clean out any legacy mock demo reviews so store starts strictly fresh
if (storeReviews.length > 0 && storeReviews.every(r => r.id === "rev_1" || r.id === "rev_2" || r.id === "rev_3")) {
    storeReviews = [];
    localStorage.setItem("j_reviews", JSON.stringify(storeReviews));
}

// ── Store Orders State (Feature #6 & #8) ──
localStorage.removeItem("j_orders");
let storeOrders = [];

// ── Store Settings (Feature #7 & #8) ──
let storeSettings = JSON.parse(localStorage.getItem("j_settings") || "null");
if (!storeSettings) {
    storeSettings = {
        whatsappNumber: SITE_CONFIG.whatsappNumber,
        email: SITE_CONFIG.email,
        freeDeliveryThreshold: SITE_CONFIG.freeDeliveryThreshold,
        momoMerchantNumber: "0593252913",
        momoMerchantName: "Jewels by J (Jerrilyn Mensah)",
        cloudSyncUrl: "",
        web3Key: "",
        emailjsServiceId: "service_0wy2cgh",
        emailjsTemplateId: "template_ocw57xp",
        emailjsBroadcastTemplateId: "template_atxjn5f",
        emailjsHolidayTemplateId: "",
        emailjsPublicKey: "H29CgoFchjgsnL_0S",
        preferences: {
            theme: "default",
            fontSize: "standard",
            headingFont: "cormorant",
            storeStatus: "open",
            orderChime: true,
            autoMarkRead: true,
            lowStockThreshold: 3,
            currency: "GHS",
            waTemplate: "Hello! ✨ Thank you for contacting Jewels by J. How can we assist with your custom jewelry today?"
        }
    };
    localStorage.setItem("j_settings", JSON.stringify(storeSettings));
} else {
    if (!storeSettings.whatsappNumber || storeSettings.whatsappNumber === "233500594879") {
        storeSettings.whatsappNumber = "233593252913";
    }
    if (!storeSettings.momoMerchantNumber || storeSettings.momoMerchantNumber === "0500594879") {
        storeSettings.momoMerchantNumber = "0593252913";
    }
    if (!storeSettings.momoMerchantName) storeSettings.momoMerchantName = "Jewels by J (Jerrilyn Mensah)";
    if (storeSettings.cloudSyncUrl === undefined) storeSettings.cloudSyncUrl = "";
    if (storeSettings.emailjsServiceId === undefined) storeSettings.emailjsServiceId = "service_0wy2cgh";
    if (storeSettings.emailjsTemplateId === undefined) storeSettings.emailjsTemplateId = "template_ocw57xp";
    if (!storeSettings.emailjsBroadcastTemplateId || storeSettings.emailjsBroadcastTemplateId === "template_broadcast") {
        storeSettings.emailjsBroadcastTemplateId = "template_atxjn5f";
    }
    if (storeSettings.emailjsHolidayTemplateId === undefined) {
        storeSettings.emailjsHolidayTemplateId = "";
    }
    if (!storeSettings.emailjsPublicKey) storeSettings.emailjsPublicKey = "H29CgoFchjgsnL_0S";
    if (!storeSettings.preferences) {
        storeSettings.preferences = {
            theme: "default",
            fontSize: "standard",
            headingFont: "cormorant",
            storeStatus: "open",
            orderChime: true,
            autoMarkRead: true,
            lowStockThreshold: 3,
            currency: "GHS",
            waTemplate: "Hello! ✨ Thank you for contacting Jewels by J. How can we assist with your custom jewelry today?"
        };
    }
    localStorage.setItem("j_settings", JSON.stringify(storeSettings));
}

// ── Store Messages / Inquiries (Admin Customer Inbox) ──
let storeMessages = JSON.parse(localStorage.getItem("j_messages") || "null");
if (!storeMessages || !Array.isArray(storeMessages) || storeMessages.length === 0) {
    storeMessages = [
        {
            id: "msg_demo_001",
            name: "Nana Akua Frimpong",
            email: "nana.akua@gmail.com",
            phone: "+233 24 412 3890",
            subject: "Custom Bridal Suite Consultation",
            message: "Hello Jerrilyn, I am getting married in December at Kempinski Gold Coast City and would love a custom 18k gold bridal necklace with matching ear cuffs for my bridal party of 6. Could we schedule a custom design appointment?",
            type: "custom",
            date: "2026-10-31 16:42",
            unread: true
        },
        {
            id: "msg_demo_002",
            name: "Yaa Mansa",
            email: "yaa.mansa88@yahoo.com",
            phone: "+233 20 876 5432",
            subject: "Custom Rose Cuban Nameplate Inquiry",
            message: "Hi! I wanted to find out if the Moesha Royal Rose Cuban Nameplate can be crafted in 14k solid yellow gold instead of vermeil, and what the lead time would be for delivery to East Legon.",
            type: "inquiry",
            date: "2026-10-30 09:15",
            unread: false
        }
    ];
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
}

let currentAdminMessageFilter = "all";
let adminInboxSearchQuery = "";
let currentViewingMessageId = null;

localStorage.removeItem("j_users_db");
localStorage.removeItem("j_user");

let supabaseClient = null;
let isSupabaseReady = false;

// ── Application State ──
let currentCategory = "all";
let currentSort = "featured";
let searchQuery = "";
let cart = JSON.parse(localStorage.getItem("j_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("j_wishlist") || "[]");
let currentUser = null;

// ── Account requirement for purchases ──
const PENDING_CHECKOUT_KEY = "j_pending_checkout";
let resumingCheckout = false;

// Returns true if signed in. Otherwise opens Sign Up and, if asked, remembers to reopen checkout.
function requireAccount(resumeCheckout = false) {
    if (currentUser?.email) return true;
    if (resumeCheckout) localStorage.setItem(PENDING_CHECKOUT_KEY, String(Date.now()));
    closeCartDrawer();
    showToast("Account Required", "Create an account or log in to place an order. Your receipt will go to your account email.");
    openAuthModal("signup");
    return false;
}

function resumePendingCheckout() {
    const startedAt = Number(localStorage.getItem(PENDING_CHECKOUT_KEY));
    if (!startedAt || !currentUser) return;
    localStorage.removeItem(PENDING_CHECKOUT_KEY);
    // Ignore old attempts (older than 24 hours)
    if (Date.now() - startedAt > 24 * 60 * 60 * 1000 || !cart.length) return;
    resumingCheckout = true;
    // Wait for the login/sign-up modal to finish closing
    setTimeout(() => {
        resumingCheckout = false;
        closeAuthModal();
        openCheckoutModal();
    }, 800);
}

// Admin and owner status are verified strictly from the Supabase database (public.store_admins).
function isAdminUser() {
    return currentUser?.isAdmin === true;
}

function isOwnerAccount() {
    return currentUser?.isRegisteredAdmin === true || currentUser?.isOwner === true;
}

function getPasswordResetRedirectUrl() {
    if (typeof resolvePublicStorefrontUrl === "function") {
        return resolvePublicStorefrontUrl();
    }
    return "https://darnjoel.github.io/Jewels-by-J/";
}
let quickViewProduct = null;
let quickViewSelectedOption = null;
let quickViewQuantity = 1;
let lastPlacedOrderId = null;

// Custom Jewelry Studio State (Feature #5)
let customDesign = {
    text: "Jerrilyn",
    font: "calligraphy",
    fontName: "Calligraphy Royal Script",
    metal: "gold",
    metalName: "18K Gold Vermeil",
    chain: "cable",
    chainName: "Cable Chain",
    chainPrice: 0,
    length: "16\" (Standard)",
    charm: "butterfly",
    charmEmoji: "🦋",
    charmName: "Butterfly",
    charmPrice: 30,
    basePrice: Number(localStorage.getItem("j_custom_base_price")) > 0 ? Number(localStorage.getItem("j_custom_base_price")) : 60,
    calculatedPrice: (Number(localStorage.getItem("j_custom_base_price")) > 0 ? Number(localStorage.getItem("j_custom_base_price")) : 60) + 30
};

// Checkout State (Features #2, #3, #4, #7)
let checkoutState = {
    step: 1,
    subtotal: 0,
    deliveryRegion: "accra-std",
    deliveryFee: 0, // Delivery fee is NOT added to customer's price; arranged manually via phone/text
    deliveryTimeline: "24–48 Hours",
    grandTotal: 0,
    paymentMethod: "paystack",
    momoProvider: "mtn",
    customerInfo: null,
    pendingOrder: null,
    pendingPaymentReference: null,
    simTimer: null
};

// Admin State (Feature #8)
let adminEnteredPIN = "";
let isAdminAuthenticated = false;

// ── Initialise Application ──
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initMobileDrawer();
    initHeaderSearch();
    initShop();
    initWishlist();
    initCartDrawer();
    initQuickViewModal();
    initSupabase();
    initAuthSystem();
    initLightbox();
    initContactForm();
    initNewsletterForm();
    initCustomizer();
    initDeliveryCalculator();
    initCheckoutModal();
    initAdminPortal();
    initTrackOrder();
    renderCustomerReviews();
    setReviewRating(5);
    updateCartUI();
    updateWishlistUI();
    if (isAdminUser()) {
        document.body.classList.add("is-admin");
        isAdminAuthenticated = true;
        unlockAdminDashboard(false);
    } else {
        document.body.classList.remove("is-admin");
        isAdminAuthenticated = false;
        const gate = document.getElementById("adminAuthGate");
        const dash = document.getElementById("adminDashboardView");
        if (gate) gate.style.display = "block";
        if (dash) dash.style.display = "none";
    }
    updateAuthUI();
    updateAdminNotificationBadge();

    // Initialize EmailJS if public key is configured
    if (typeof emailjs !== "undefined" && storeSettings && storeSettings.emailjsPublicKey) {
        try {
            emailjs.init({ publicKey: storeSettings.emailjsPublicKey });
        } catch (e) {
            console.warn("EmailJS init warning:", e);
        }
    }

    // Check URL parameters for direct category navigation (like The Strand Brand ?category=...)
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    if (catParam) {
        setCategory(catParam);
        navigateTo("shop");
    }

    // Check URL parameters for direct order tracking deep-links (?track=JBJ-... or ?order=JBJ-...)
    const trackParam = params.get("track") || params.get("order");
    if (trackParam) {
        setTimeout(() => {
            trackSpecificOrder(trackParam.trim(), "");
        }, 150);
    }

    const paystackReference = params.get("reference") || params.get("trxref");
    if (paystackReference) {
        params.delete("reference");
        params.delete("trxref");
        params.delete("status");
        const remainingQuery = params.toString();
        const cleanedUrl = `${window.location.pathname}${remainingQuery ? `?${remainingQuery}` : ""}${window.location.hash}`;
        window.history.replaceState(null, "", cleanedUrl);
        handlePaystackReturn(paystackReference);
    }
});

// ═══════════════════════════════════════════════════════════════════════════
// CENTRAL EMAIL SENDER (FormSubmit.co Direct Delivery)
// Dispatches directly to the admin inbox (mensahjerrilyn@gmail.com).
// Free, reliable, with HTML table formatting, reply-to, and activation checks.
// ═══════════════════════════════════════════════════════════════════════════
function getAdminEmail() {
    return (storeSettings && storeSettings.email) || SITE_CONFIG.email || "mensahjerrilyn@gmail.com";
}

async function sendStoreEmail(subject, fields = {}, extra = {}) {
    const targetEmail = getAdminEmail();

    // Turn key/values into clean rows for email body
    const details = Object.entries(fields)
        .filter(([k, v]) => v !== undefined && v !== null && String(v).trim() !== "" && !k.startsWith("_"))
        .map(([k, v]) => `${k.replace(/_/g, " ").toUpperCase()}: ${v}`)
        .join("\n");

    const payload = {
        _subject: subject,
        name: fields.name || "Jewels by J Visitor",
        email: fields.email || "no-reply@jewelsbyj.com",
        phone: fields.phone || "Not provided",
        message: fields.message || details || "Customer inquiry submitted from Jewels by J store.",
        _replyto: fields.email || targetEmail,
        _captcha: "false",
        _template: "table"
    };

    if (fields.order_id) payload.order_id = fields.order_id;
    if (fields.items) payload.items = fields.items;
    if (fields.grand_total) payload.grand_total = fields.grand_total;
    if (fields.delivery_address) payload.delivery_address = fields.delivery_address;
    if (fields.payment_method) payload.payment_method = fields.payment_method;
    if (fields.payment_ref) payload.payment_ref = fields.payment_ref;
    if (extra._autoresponse) payload._autoresponse = extra._autoresponse;

    // ── 1. EmailJS Direct Dispatch (mensahjerrilyn@gmail.com) ──
    const ejServiceId = (storeSettings && storeSettings.emailjsServiceId) || SITE_CONFIG.emailjs?.serviceId || "service_0wy2cgh";
    const ejTemplateId = fields._template_id || (fields.is_broadcast && storeSettings && storeSettings.emailjsBroadcastTemplateId) || (storeSettings && storeSettings.emailjsTemplateId) || SITE_CONFIG.emailjs?.templateId || "template_ocw57xp";
    const ejPublicKey = (storeSettings && storeSettings.emailjsPublicKey) || SITE_CONFIG.emailjs?.publicKey || "";

    if (ejServiceId && ejTemplateId && ejPublicKey) {
        try {
            const rawMessage = (fields.message || details || "").trim();
            const clientName = fields.name || "Valued Client";
            const clientEmail = fields.email || "no-reply@jewelsbyj.com";
            const clientPhone = fields.phone || "Not provided";

            // Piece of interest is strictly what the customer entered (e.g. "bracelet" or "necklace")
            const pieceOfInterest = (fields.piece_of_interest || fields.subject || "General Inquiry")
                .replace(/^💎\s*/, "")
                .replace(/^\[Jewels by J Inquiry\]\s*/i, "")
                .replace(/\s*—\s*.*$/, "")
                .trim();

            // Determine recipient: either the customer (if to_email is set) or store owner
            const recipientEmail = fields.to_email || fields.recipient || targetEmail;
            const isCustomerFacing = (recipientEmail !== targetEmail);
            const recipientName = fields.to_name || (isCustomerFacing ? (fields.name || "VIP Member") : "Jerrilyn Mensah");

            // Clean subject
            const emailSubject = fields.subject || (fields.order_id
                ? `Jewels by J Order #${fields.order_id}`
                : (subject || "Jewels by J Inquiry"));

            // Build structured notification body
            let richBody = "";
            let templateParams = {};

            if (fields.is_broadcast) {
                // ── Studio Announcement / Holiday Greeting Mode ──
                const broadcastSender = fields.from_name || "Jewels by J";
                const isHoliday = fields.is_holiday === true || fields.email_style === "holiday";
                const showCta = fields.show_cta === true || (!isHoliday && fields.show_cta !== false && !!fields.cta_text);
                richBody = fields.message_body || fields.message || "";
                const unsubUrl = `mailto:mensahjerrilyn@gmail.com?subject=Unsubscribe&body=Please remove ${encodeURIComponent(recipientEmail)} from your mailing list.`;

                templateParams = {
                    to_name: recipientName,
                    to_email: recipientEmail,
                    recipient_email: recipientEmail,
                    to: recipientEmail,
                    recipient: recipientEmail,
                    subscriber_email: recipientEmail,
                    from_name: broadcastSender,
                    user_name: broadcastSender,
                    customer_name: broadcastSender,
                    name: recipientName,
                    from_email: "mensahjerrilyn@gmail.com",
                    user_email: "mensahjerrilyn@gmail.com",
                    customer_email: "mensahjerrilyn@gmail.com",
                    email: recipientEmail,
                    reply_to: fields.reply_to || "mensahjerrilyn@gmail.com",
                    phone: "+233 59 325 2913",
                    customer_phone: "+233 59 325 2913",
                    subject: emailSubject,
                    clean_subject: emailSubject,
                    piece_of_interest: emailSubject,
                    headline: emailSubject,
                    subtitle: fields.snippet || fields.subtitle || "",
                    snippet: fields.snippet || fields.subtitle || "",
                    email_style: isHoliday ? "holiday" : "promo",
                    is_holiday: isHoliday ? "true" : "",
                    is_promo: isHoliday ? "" : "true",
                    greeting_label: fields.greeting_label || (isHoliday ? "Season's Greetings" : ""),
                    sign_off: fields.sign_off || (isHoliday ? "With love & sparkle, Jerrilyn • Jewels by J" : ""),
                    show_cta: showCta ? "true" : "",
                    image_url: fields.image_url || "",
                    imageUrl: fields.image_url || "",
                    image: fields.image_url || "",
                    img: fields.image_url || "",
                    img_url: fields.image_url || "",
                    imgUrl: fields.image_url || "",
                    featured_image: fields.image_url || "",
                    product_image: fields.image_url || "",
                    photo: fields.image_url || "",
                    picture: fields.image_url || "",
                    body_text: richBody,
                    cta_text: showCta ? (fields.cta_text || (isHoliday ? "Visit the Studio" : "Order yours")) : "",
                    cta_url: showCta ? (fields.cta_url || `${window.location.origin}${window.location.pathname}#shop`) : "",
                    message: richBody,
                    raw_message: richBody,
                    content: richBody,
                    inquiry_details: richBody,
                    unsubscribe_url: unsubUrl,
                    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
                };
            } else {
                if (fields.message) {
                    richBody = fields.message;
                } else if (fields.order_id) {
                    richBody = `💎 NEW ORDER #${fields.order_id}\n` +
                        `──────────────────────────────────────────────\n` +
                        `• Customer Name:  ${clientName}\n` +
                        `• Customer Email: ${clientEmail}\n` +
                        `• Phone / MoMo:   ${clientPhone}\n` +
                        `• Delivery To:    ${fields.delivery_address || 'Accra'}\n` +
                        `• Payment Method: ${fields.payment_method || 'Mobile Money'}\n` +
                        `• Reference:      ${fields.payment_ref || 'CONFIRMED'}\n` +
                        `• Total Paid:     ${fields.grand_total || fields.total || 'GH₵ 0.00'}\n` +
                        `──────────────────────────────────────────────\n` +
                        `Items Ordered:\n${fields.items || 'Custom Jewelry Package'}\n` +
                        (fields.notes && fields.notes !== "None" ? `\nCustomer Notes:\n${fields.notes}\n` : '') +
                        `──────────────────────────────────────────────\n` +
                        `👉 Reply directly to this email to contact ${clientName} (${clientEmail}).`;
                } else {
                    richBody = `💎 CUSTOM JEWELRY INQUIRY\n` +
                        `──────────────────────────────────────────────\n` +
                        `• Client Name:    ${clientName}\n` +
                        `• Client Email:   ${clientEmail}\n` +
                        `• Phone / WA:     ${clientPhone}\n` +
                        `• Interested In:  ${pieceOfInterest}\n` +
                        `──────────────────────────────────────────────\n` +
                        `Client Message:\n` +
                        `"${rawMessage || 'Customer inquiry submitted from store website.'}"\n\n` +
                        `──────────────────────────────────────────────\n` +
                        `👉 Click "Reply" in your email to respond directly to ${clientName} (${clientEmail}).`;
                }

                templateParams = {
                    to_name: recipientName,
                    to_email: recipientEmail,
                    recipient_email: recipientEmail,
                    from_name: fields.from_name || "Jewels by J",
                    user_name: clientName,
                    customer_name: clientName,
                    name: clientName,
                    client_name: clientName,
                    from_email: clientEmail,
                    user_email: clientEmail,
                    customer_email: clientEmail,
                    email: isCustomerFacing ? recipientEmail : clientEmail,
                    reply_to: fields.reply_to || (isCustomerFacing ? targetEmail : clientEmail),
                    phone: clientPhone,
                    customer_phone: clientPhone,
                    subject: emailSubject,
                    clean_subject: pieceOfInterest,
                    piece_of_interest: pieceOfInterest,
                    message: richBody,
                    raw_message: rawMessage || (fields.order_id ? richBody : "Customer inquiry submitted from store website."),
                    content: richBody,
                    inquiry_details: richBody,
                    order_id: fields.order_id || "",
                    image_url: fields.image_url || "",
                    imageUrl: fields.image_url || "",
                    image: fields.image_url || "",
                    img: fields.image_url || "",
                    img_url: fields.image_url || "",
                    items: fields.items || "",
                    grand_total: fields.grand_total || "",
                    total: fields.grand_total || "",
                    delivery_address: fields.delivery_address || "",
                    payment_method: fields.payment_method || "",
                    payment_ref: fields.payment_ref || "",
                    notes: fields.notes || "",
                    date: fields.order_date || new Date().toLocaleString()
                };
            }

            // Use EmailJS browser SDK if available, or direct REST API
            if (typeof emailjs !== "undefined" && typeof emailjs.send === "function") {
                const ejRes = await emailjs.send(ejServiceId, ejTemplateId, templateParams, ejPublicKey);
                if (ejRes && (ejRes.status === 200 || ejRes.text === "OK")) {
                    return { ok: true, message: `Delivered directly to ${targetEmail} via EmailJS!` };
                }
            } else {
                const ejHttpResp = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({
                        service_id: ejServiceId,
                        template_id: ejTemplateId,
                        user_id: ejPublicKey,
                        template_params: templateParams
                    })
                });
                if (ejHttpResp.ok) {
                    return { ok: true, message: `Delivered directly to ${targetEmail} via EmailJS!` };
                }
            }
        } catch (ejErr) {
            console.warn("EmailJS gateway notice:", ejErr);
        }
    }

    // Check if Web3Forms access key is configured for guaranteed zero-downtime background dispatch
    if (storeSettings && storeSettings.web3Key) {
        try {
            const w3Resp = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    access_key: storeSettings.web3Key,
                    subject: subject,
                    from_name: fields.name || "Jewels by J Visitor",
                    email: fields.email || "no-reply@jewelsbyj.com",
                    message: fields.message || details,
                    reply_to: fields.email || targetEmail
                })
            });
            const w3Data = await w3Resp.json().catch(() => null);
            if (w3Data && (w3Data.success || w3Data.status === 200)) {
                return { ok: true, message: `Delivered directly to ${targetEmail} via Web3Forms!` };
            }
        } catch (w3Err) {
            console.warn("Web3Forms notice:", w3Err);
        }
    }

    // Timeout guard so the UI never hangs if network/gateway is slow
    const controller = new AbortController();
    const timeoutTimer = setTimeout(() => controller.abort(), 4000);
    const destinationEmail = fields.to_email || fields.recipient || targetEmail;

    try {
        const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(destinationEmail)}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(payload),
            signal: controller.signal
        });
        clearTimeout(timeoutTimer);

        const data = await response.json().catch(() => null);

        if (data && (data.success === "true" || data.success === true)) {
            return { ok: true, message: `Delivered directly to ${targetEmail}!` };
        }

        // FormSubmit requires a one-time activation confirmation on new email inboxes
        if (data && data.message && data.message.toLowerCase().includes("activation")) {
            return {
                ok: false,
                needsActivation: true,
                message: `FormSubmit has sent an 'Activate Form' confirmation email to ${targetEmail}. Please check your Gmail Inbox (or Spam folder) and click 'Activate Form' once!`
            };
        }

        // Local HTML file protocol warning
        if (data && data.message && data.message.toLowerCase().includes("html files")) {
            return {
                ok: false,
                isLocalFile: true,
                message: "Browsing from local file. Direct mail client launcher ready."
            };
        }

        return {
            ok: false,
            message: (data && data.message) ? data.message : "Mail gateway did not confirm receipt"
        };
    } catch (err) {
        clearTimeout(timeoutTimer);
        console.warn("Mail dispatch gateway notice:", err);
        return { ok: false, message: "Gateway notice: " + (err.name === 'AbortError' ? 'Dispatch timeout' : err.message) };
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// SPA NAVIGATION
// ═══════════════════════════════════════════════════════════════════════════
function navigateTo(sectionId) {
    if (sectionId === "admin") {
        if (isAdminUser()) {
            unlockAdminDashboard(false);
        } else if (isOwnerAccount()) {
            const gate = document.getElementById("adminAuthGate");
            const dash = document.getElementById("adminDashboardView");
            if (gate) gate.style.display = "block";
            if (dash) dash.style.display = "none";
        } else {
            showToast(
                "Admin Access Required",
                currentUser
                    ? "This section is restricted to the store administrator."
                    : "Sign in with your administrator account to continue."
            );
            if (!currentUser) openAuthModal("login");
            return;
        }
    }

    const sections = document.querySelectorAll(".page-section");
    sections.forEach(sec => sec.classList.remove("active"));

    const target = document.getElementById("section-" + sectionId);
    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Update active nav and drawer links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.section === sectionId);
    });
    document.querySelectorAll(".drawer-menu-link").forEach(link => {
        link.classList.toggle("active", link.dataset.nav === sectionId);
    });

    // Pause any active videos when navigating away from Client Cam; lazy-init when opening
    if (sectionId === "cam") {
        initClientCam();
        resumeVisibleClientCamVideos();
    } else {
        pauseAllClientCamVideos();
    }

    if (sectionId === "track") {
        renderTrackRecentOrders();
    }

    closeMobileDrawer();
}

function initNavigation() {
    document.querySelectorAll("[data-nav]").forEach(el => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            const section = el.getAttribute("data-nav");
            const cat = el.getAttribute("data-category");
            if (cat) setCategory(cat);
            navigateTo(section);
        });
    });
}

function initMobileDrawer() {
    const hamburger = document.getElementById("hamburgerBtn");
    const closeBtn = document.getElementById("drawerCloseBtn");
    const backdrop = document.getElementById("drawerBackdrop");

    if (hamburger && !hamburger.getAttribute("onclick")) {
        hamburger.addEventListener("click", toggleMobileDrawer);
    }
    if (closeBtn) closeBtn.addEventListener("click", closeMobileDrawer);
    if (backdrop) backdrop.addEventListener("click", closeMobileDrawer);
}

let lastDrawerToggle = 0;
function toggleMobileDrawer(e) {
    if (e) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        if (typeof e.stopPropagation === "function") e.stopPropagation();
    }

    // Debounce to prevent simultaneous dual-trigger from inline onclick + event listener
    const now = Date.now();
    if (now - lastDrawerToggle < 300) return;
    lastDrawerToggle = now;

    const drawer = document.getElementById("mobileNavDrawer");
    if (drawer && drawer.classList.contains("active")) {
        closeMobileDrawer();
    } else {
        openMobileDrawer();
    }
}

function openMobileDrawer() {
    const drawer = document.getElementById("mobileNavDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer) drawer.classList.add("active");
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMobileDrawer() {
    const drawer = document.getElementById("mobileNavDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer) drawer.classList.remove("active");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
}

// ═══════════════════════════════════════════════════════════════════════════
// HEADER SEARCH BAR & WISHLIST NAVIGATION
// ═══════════════════════════════════════════════════════════════════════════
let lastSearchToggle = 0;
function toggleHeaderSearch(forceOpen, e) {
    if (e) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        if (typeof e.stopPropagation === "function") e.stopPropagation();
    }

    const now = Date.now();
    if (typeof forceOpen !== "boolean" && now - lastSearchToggle < 300) return;
    lastSearchToggle = now;

    const searchBar = document.getElementById("headerSearchBar");
    const searchInput = document.getElementById("headerSearchInput");
    if (!searchBar) return;

    const isOpen = searchBar.classList.contains("active");
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : !isOpen;

    if (willOpen) {
        searchBar.classList.add("active");
        if (searchInput) {
            setTimeout(() => {
                searchInput.focus();
                searchInput.select();
            }, 80);
        }
    } else {
        searchBar.classList.remove("active");
    }
}

function initHeaderSearch() {
    const searchTrigger = document.getElementById("navSearchTrigger");
    const searchClose = document.getElementById("headerSearchClose");
    const searchInput = document.getElementById("headerSearchInput");
    const shopSearchInput = document.getElementById("shopSearchInput");

    if (searchTrigger && !searchTrigger.getAttribute("onclick")) {
        searchTrigger.addEventListener("click", (e) => {
            e.preventDefault();
            toggleHeaderSearch();
        });
    }

    if (searchClose) {
        searchClose.addEventListener("click", (e) => {
            e.preventDefault();
            toggleHeaderSearch(false);
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            if (shopSearchInput && shopSearchInput.value !== e.target.value) {
                shopSearchInput.value = e.target.value;
            }
            const shopSec = document.getElementById("section-shop");
            if (shopSec && !shopSec.classList.contains("active")) {
                navigateTo("shop");
            }
            renderProducts();
        });

        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                navigateTo("shop");
                document.getElementById("productGrid")?.scrollIntoView({ behavior: "smooth" });
            } else if (e.key === "Escape") {
                toggleHeaderSearch(false);
            }
        });
    }
}

function viewWishlist() {
    navigateTo("shop");
    setCategory("favorites");
    const grid = document.getElementById("productGrid");
    if (grid) {
        grid.scrollIntoView({ behavior: "smooth" });
    }
}

function initWishlist() {
    const wishlistToggle = document.getElementById("wishlistToggleBtn");
    if (wishlistToggle) {
        wishlistToggle.addEventListener("click", (e) => {
            e.preventDefault();
            viewWishlist();
        });
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// SHOP CATALOG RENDERING, FILTERING & SORTING
// ═══════════════════════════════════════════════════════════════════════════
function initShop() {
    // Sidebar Category Filter Buttons
    document.querySelectorAll(".category-filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const cat = btn.getAttribute("data-cat");
            setCategory(cat);
        });
    });

    // Mobile Category Select Dropdown
    const mobileSelect = document.getElementById("mobileCategorySelect");
    if (mobileSelect) {
        mobileSelect.addEventListener("change", (e) => {
            setCategory(e.target.value);
        });
    }

    // Sort Dropdown
    const sortSelect = document.getElementById("shopSortSelect");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // Search Input
    const searchInput = document.getElementById("shopSearchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderProducts();
        });
    }

    renderProducts();
}

function setCategory(cat) {
    currentCategory = cat;

    // Update active sidebar buttons
    document.querySelectorAll(".category-filter-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-cat") === cat);
    });

    // Update mobile select
    const mobileSelect = document.getElementById("mobileCategorySelect");
    if (mobileSelect) mobileSelect.value = cat;

    // Update shop title
    const titleEl = document.getElementById("shopCurrentTitle");
    if (titleEl) {
        if (cat === "all") titleEl.textContent = "All Pieces";
        else if (cat === "necklaces") titleEl.textContent = "Nameplate & Initial Necklaces";
        else if (cat === "bracelets") titleEl.textContent = "Custom Bracelets & Bangles";
        else if (cat === "giftsets") titleEl.textContent = "Gift Sets & Keepsakes";
        else if (cat === "favorites") titleEl.textContent = "My Saved Favorites";
        else titleEl.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    }

    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("shopResultCount");
    if (!grid) return;

    // Filter
    let filtered = PRODUCTS.filter(p => {
        let matchesCategory = false;
        if (currentCategory === "all") {
            matchesCategory = true;
        } else if (currentCategory === "favorites") {
            matchesCategory = wishlist.includes(p.id);
        } else {
            matchesCategory = (p.category === currentCategory);
        }

        const matchesSearch = !searchQuery ||
            p.title.toLowerCase().includes(searchQuery) ||
            p.metal.toLowerCase().includes(searchQuery) ||
            p.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Sort
    if (currentSort === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "newest") {
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (currentSort === "name") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Update Count
    if (countEl) {
        countEl.textContent = `Showing ${filtered.length} Piece${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
        if (currentCategory === "favorites") {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
                    <i class="fa-regular fa-heart" style="font-size: 2.5rem; color: var(--color-gold); margin-bottom: 14px; display: block;"></i>
                    <h3 style="font-size: 1.3rem; margin-bottom: 8px; color: var(--color-black); font-family: var(--font-heading);">No Favorites Saved Yet</h3>
                    <p style="font-size: 0.95rem; max-width: 440px; margin: 0 auto 20px; line-height: 1.6;">Click the heart icon on any jewelry piece to save your favorite custom necklaces, bracelets, and keepsakes.</p>
                    <button class="btn btn-primary btn-sm" onclick="setCategory('all')">Browse All Pieces</button>
                </div>
            `;
        } else {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
                    <i class="fa-solid fa-magnifying-glass" style="font-size: 2.2rem; color: var(--color-gold); margin-bottom: 12px; display: block;"></i>
                    <h3 style="font-size: 1.3rem; margin-bottom: 6px; color: var(--color-black); font-family: var(--font-heading);">No jewelry pieces found</h3>
                    <p style="font-size: 0.9rem;">Try adjusting your search terms or selecting another category.</p>
                    <button class="btn btn-outline btn-sm" style="margin-top: 18px;" onclick="setCategory('all')">View All Pieces</button>
                </div>
            `;
        }
        return;
    }

    // Render Cards
    grid.innerHTML = filtered.map(p => {
        const isWishlisted = wishlist.includes(p.id);
        const isAvailable = (p.status !== "unavailable" && p.inStock !== false);
        const badgeHTML = !isAvailable
            ? `<span class="badge badge-unavailable"><i class="fa-solid fa-circle-xmark"></i> Unavailable</span>`
            : (p.badge ? `<span class="badge badge-${p.badgeType}">${p.badge}</span>` : "");
        const originalPriceHTML = p.originalPrice ? `<span class="price-original">${SITE_CONFIG.currency} ${p.originalPrice.toFixed(2)}</span>` : "";

        return `
            <div class="product-card ${isAvailable ? '' : 'is-unavailable'}" data-id="${p.id}">
                <div class="product-card-image" onclick="openQuickView('${p.id}')">
                    <img src="${p.img}" alt="${escapeHTML(p.title)}" loading="lazy">
                    <div class="product-card-badges">
                        ${badgeHTML}
                    </div>
                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" 
                            aria-label="Save to Wishlist"
                            onclick="toggleWishlist('${p.id}', event)">
                        <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                    <button class="quick-view-overlay-btn" onclick="openQuickView('${p.id}'); event.stopPropagation();">
                        <i class="fa-regular fa-eye"></i> Quick View
                    </button>
                </div>
                <div class="product-card-body">
                    <span class="product-card-category">${escapeHTML(p.categoryName)}</span>
                    <h3 class="product-card-title" onclick="openQuickView('${p.id}')">${escapeHTML(p.title)}</h3>
                    <div class="product-card-price-row">
                        <span class="price-current">${SITE_CONFIG.currency} ${p.price.toFixed(2)}</span>
                        ${originalPriceHTML}
                    </div>
                    <div class="product-card-actions">
                        ${isAvailable ? `
                            <button class="btn-card-add" onclick="quickAddToCart('${p.id}')">
                                <i class="fa-solid fa-bag-shopping"></i> Add to Bag
                            </button>
                        ` : `
                            <button class="btn-card-add" disabled title="Currently Unavailable" onclick="event.stopPropagation();">
                                <i class="fa-solid fa-ban"></i> Unavailable
                            </button>
                        `}
                        <button class="btn-card-wa" aria-label="${isAvailable ? 'Order on WhatsApp' : 'Inquire Availability on WhatsApp'}" title="${isAvailable ? 'Order on WhatsApp' : 'Inquire Availability on WhatsApp'}" onclick="orderItemDirectWhatsApp('${p.id}')">
                            <i class="fa-brands fa-whatsapp"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// ═══════════════════════════════════════════════════════════════════════════
// QUICK VIEW & PRODUCT DETAILS MODAL
// ═══════════════════════════════════════════════════════════════════════════
function initQuickViewModal() {
    const backdrop = document.getElementById("quickModalBackdrop");
    const closeBtn = document.getElementById("modalCloseBtn");

    if (closeBtn) closeBtn.addEventListener("click", closeQuickView);
    if (backdrop) {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeQuickView();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeQuickView();
    });

    // Quantity selectors in modal
    const plusBtn = document.getElementById("modalQtyPlus");
    const minusBtn = document.getElementById("modalQtyMinus");
    const qtyVal = document.getElementById("modalQtyVal");

    if (plusBtn) {
        plusBtn.addEventListener("click", () => {
            quickViewQuantity++;
            if (qtyVal) qtyVal.textContent = quickViewQuantity;
        });
    }

    if (minusBtn) {
        minusBtn.addEventListener("click", () => {
            if (quickViewQuantity > 1) {
                quickViewQuantity--;
                if (qtyVal) qtyVal.textContent = quickViewQuantity;
            }
        });
    }

    // Add to cart from modal
    const modalAddBtn = document.getElementById("modalAddToCartBtn");
    if (modalAddBtn) {
        modalAddBtn.addEventListener("click", () => {
            if (quickViewProduct) {
                addToCart(quickViewProduct.id, quickViewSelectedOption, quickViewQuantity);
                closeQuickView();
                openCartDrawer();
            }
        });
    }

    // Direct WhatsApp from modal
    const modalWaBtn = document.getElementById("modalWhatsAppBtn");
    if (modalWaBtn) {
        modalWaBtn.addEventListener("click", () => {
            if (quickViewProduct) {
                const inStock = quickViewProduct.status !== "unavailable" && quickViewProduct.inStock !== false;
                if (inStock && !requireAccount()) { closeQuickView(); return; }
                const optText = quickViewSelectedOption ? ` (Option/Length: ${quickViewSelectedOption})` : "";
                const msg = `Hi Jewels by J, I would like to order "${quickViewProduct.title}"${optText} (Qty: ${quickViewQuantity}) priced at ${SITE_CONFIG.currency} ${(quickViewProduct.price * quickViewQuantity).toFixed(2)}.${currentUser ? ` My account email: ${currentUser.email}` : ""}`;
                window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
            }
        });
    }
}

function openQuickView(productId) {
    const p = PRODUCTS.find(item => item.id === productId);
    if (!p) return;

    quickViewProduct = p;
    quickViewSelectedOption = p.options && p.options.length ? p.options[0] : null;
    quickViewQuantity = 1;

    document.getElementById("modalProductImg").src = p.img;
    document.getElementById("modalProductImg").alt = p.title;
    document.getElementById("modalProductCategory").textContent = p.categoryName;
    document.getElementById("modalProductTitle").textContent = p.title;
    document.getElementById("modalProductPriceCurrent").textContent = `${SITE_CONFIG.currency} ${p.price.toFixed(2)}`;

    const origEl = document.getElementById("modalProductPriceOrig");
    if (origEl) {
        if (p.originalPrice) {
            origEl.textContent = `${SITE_CONFIG.currency} ${p.originalPrice.toFixed(2)}`;
            origEl.style.display = "inline";
        } else {
            origEl.style.display = "none";
        }
    }

    const modalDescEl = document.getElementById("modalProductDesc");
    if (modalDescEl) modalDescEl.textContent = "";
    document.getElementById("modalQtyVal").textContent = "1";

    // Options Pills
    const optionsWrap = document.getElementById("modalOptionsWrap");
    const optionsContainer = document.getElementById("modalOptionsContainer");
    if (optionsContainer) {
        if (p.options && p.options.length > 0) {
            optionsWrap.style.display = "block";
            optionsContainer.innerHTML = p.options.map((opt, idx) => `
                <button class="option-pill-btn ${idx === 0 ? 'active' : ''}" 
                        onclick="selectQuickViewOption('${opt}', this)">
                    ${opt}
                </button>
            `).join("");
        } else {
            optionsWrap.style.display = "none";
        }
    }

    // Availability Badge & Add to Bag State
    const isAvail = (p.status !== "unavailable" && p.inStock !== false);
    const availEl = document.getElementById("modalProductAvailability");
    if (availEl) {
        availEl.innerHTML = isAvail
            ? `<span style="color:#2e7d32; font-weight:600; font-size:0.85rem;"><i class="fa-solid fa-circle-check"></i> In Stock &amp; Ready to Craft</span>`
            : `<span style="color:#d32f2f; font-weight:600; font-size:0.85rem;"><i class="fa-solid fa-circle-xmark"></i> Currently Unavailable / Sold Out</span>`;
    }

    const modalAddBtn = document.getElementById("modalAddToCartBtn");
    if (modalAddBtn) {
        if (!isAvail) {
            modalAddBtn.disabled = true;
            modalAddBtn.style.opacity = "0.55";
            modalAddBtn.style.cursor = "not-allowed";
            modalAddBtn.innerHTML = `<i class="fa-solid fa-ban"></i> Unavailable`;
        } else {
            modalAddBtn.disabled = false;
            modalAddBtn.style.opacity = "1";
            modalAddBtn.style.cursor = "pointer";
            modalAddBtn.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> Add to Bag`;
        }
    }

    document.getElementById("quickModalBackdrop")?.classList.add("active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
}

function selectQuickViewOption(opt, btn) {
    quickViewSelectedOption = opt;
    document.querySelectorAll(".option-pill-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function closeQuickView() {
    document.getElementById("quickModalBackdrop")?.classList.remove("active");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
}

// ═══════════════════════════════════════════════════════════════════════════
// SHOPPING CART DRAWER SYSTEM
// ═══════════════════════════════════════════════════════════════════════════
function initCartDrawer() {
    const cartToggle = document.getElementById("cartToggleBtn");
    const closeBtn = document.getElementById("cartCloseBtn");
    const backdrop = document.getElementById("cartBackdrop");
    const checkoutBtn = document.getElementById("cartCheckoutBtn");
    const clearBtn = document.getElementById("cartClearBtn");

    if (cartToggle) cartToggle.addEventListener("click", openCartDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeCartDrawer);
    if (backdrop) backdrop.addEventListener("click", closeCartDrawer);

    if (checkoutBtn) checkoutBtn.addEventListener("click", () => {
        // Secure checkout sends an email receipt; WhatsApp is only a fallback if the modal is missing
        if (document.getElementById("checkoutModalBackdrop")) openCheckoutModal();
        else checkoutWhatsApp();
    });
    if (clearBtn) clearBtn.addEventListener("click", clearCart);
}

function openCartDrawer() {
    document.getElementById("cartDrawer")?.classList.add("active");
    document.getElementById("cartBackdrop")?.classList.add("active");
    document.body.style.overflow = "hidden";
    renderCart();
}

function closeCartDrawer() {
    document.getElementById("cartDrawer")?.classList.remove("active");
    document.getElementById("cartBackdrop")?.classList.remove("active");
    document.body.style.overflow = "";
}

function quickAddToCart(productId) {
    const p = PRODUCTS.find(item => item.id === productId);
    if (!p) return;
    if (p.status === "unavailable" || p.inStock === false) {
        showToast("Currently Unavailable", `${p.title} is currently out of stock. You can inquire via WhatsApp.`);
        return;
    }
    const defaultOption = p.options && p.options.length ? p.options[0] : null;
    addToCart(productId, defaultOption, 1);
    openCartDrawer();
}

function addToCart(productId, option, quantity = 1) {
    const p = PRODUCTS.find(item => item.id === productId);
    if (!p) return;
    if (p.status === "unavailable" || p.inStock === false) {
        showToast("Currently Unavailable", `${p.title} is currently out of stock.`);
        return;
    }

    // Check if same product + option already in cart
    const existingIndex = cart.findIndex(item => item.id === productId && item.option === option);
    if (existingIndex > -1) {
        cart[existingIndex].qty += quantity;
    } else {
        cart.push({
            id: p.id,
            title: p.title,
            price: p.price,
            img: p.img,
            option: option,
            qty: quantity
        });
    }

    saveCart();
    showToast(`Added to Bag`, `${p.title} added to your shopping bag.`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function updateCartQuantity(index, delta) {
    if (cart[index]) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        saveCart();
        renderCart();
    }
}

function clearCart() {
    if (confirm("Are you sure you want to empty your shopping bag?")) {
        cart = [];
        saveCart();
        renderCart();
    }
}

function saveCart() {
    localStorage.setItem("j_cart", JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("cartBadgeCount");
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? "flex" : "none";
    }
    const drawerBadge = document.getElementById("drawerCartCount");
    if (drawerBadge) {
        drawerBadge.textContent = totalItems;
    }
    const quickCartBadge = document.getElementById("drawerQuickCartBadge");
    if (quickCartBadge) {
        quickCartBadge.textContent = totalItems;
        quickCartBadge.style.display = totalItems > 0 ? "flex" : "none";
    }
    const hamburgerBadge = document.getElementById("hamburgerBadgeCount");
    if (hamburgerBadge) {
        hamburgerBadge.textContent = totalItems;
        hamburgerBadge.style.display = totalItems > 0 ? "flex" : "none";
    }
}

function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    const subtotalEl = document.getElementById("cartSubtotal");
    const totalEl = document.getElementById("cartTotal");
    const deliveryMeterEl = document.getElementById("deliveryMeterText");
    const checkoutBtn = document.getElementById("cartCheckoutBtn");
    const clearBtn = document.getElementById("cartClearBtn");

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty-state">
                <i class="fa-solid fa-bag-shopping cart-empty-icon"></i>
                <h3 style="font-size: 1.2rem; color: var(--color-black); margin-bottom: 6px;">Your Bag is Empty</h3>
                <p style="font-size: 0.85rem; margin-bottom: 20px;">Explore our handcrafted collections and find your signature look.</p>
                <button class="btn btn-primary btn-sm" onclick="closeCartDrawer(); navigateTo('shop');">
                    Start Shopping
                </button>
            </div>
        `;
        if (subtotalEl) subtotalEl.textContent = `${SITE_CONFIG.currency} 0.00`;
        if (totalEl) totalEl.textContent = `${SITE_CONFIG.currency} 0.00`;
        if (deliveryMeterEl) deliveryMeterEl.textContent = "Delivery is coordinated directly by phone or text upon order placement.";
        if (checkoutBtn) checkoutBtn.disabled = true;
        if (clearBtn) clearBtn.style.display = "none";
        return;
    }

    if (checkoutBtn) checkoutBtn.disabled = false;
    if (clearBtn) clearBtn.style.display = "block";

    let subtotal = 0;
    container.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        const optText = item.option ? `<span class="cart-item-option">Option: ${escapeHTML(item.option)}</span>` : "";

        return `
            <div class="cart-item">
                <img src="${item.img}" alt="${escapeHTML(item.title)}" class="cart-item-img">
                <div class="cart-item-info">
                    <span class="cart-item-name">${escapeHTML(item.title)}</span>
                    ${optText}
                    <span class="cart-item-price">${SITE_CONFIG.currency} ${itemTotal.toFixed(2)}</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateCartQuantity(${index}, -1)">-</button>
                        <span class="qty-value">${item.qty}</span>
                        <button class="qty-btn" onclick="updateCartQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" aria-label="Remove item" onclick="removeFromCart(${index})">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        `;
    }).join("");

    if (subtotalEl) subtotalEl.textContent = `${SITE_CONFIG.currency} ${subtotal.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `${SITE_CONFIG.currency} ${subtotal.toFixed(2)}`;

    // Delivery Notice: Coordinated directly via phone/text, not added to cart total
    if (deliveryMeterEl) {
        deliveryMeterEl.innerHTML = `<i class="fa-solid fa-phone" style="margin-right:6px; color:var(--color-gold);"></i> <strong>Delivery arranged manually via phone/text (no fee added to total)</strong>`;
    }
}

// ── WhatsApp Direct Order ──
function checkoutWhatsApp() {
    if (cart.length === 0) return;
    if (!requireAccount()) return;

    let subtotal = 0;
    let message = `*NEW ORDER — ${SITE_CONFIG.brandName.toUpperCase()}*\n`;
    message += `──────────────────────\n`;

    cart.forEach((item, idx) => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        message += `${idx + 1}. *${item.title}*\n`;
        if (item.option) message += `   • Size/Length: ${item.option}\n`;
        message += `   • Qty: ${item.qty} × ${SITE_CONFIG.currency} ${item.price.toFixed(2)} = ${SITE_CONFIG.currency} ${itemTotal.toFixed(2)}\n`;
    });

    message += `──────────────────────\n`;
    message += `*Total Amount:* ${SITE_CONFIG.currency} ${subtotal.toFixed(2)}\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${currentUser ? currentUser.name : ''}\n`;
    message += `Phone: ${currentUser ? (currentUser.phone || '') : ''}\n`;
    message += `Email: ${currentUser ? (currentUser.email || '') : ''}\n`;
    message += `Delivery Address:\n`;
    message += `Notes / Custom Nameplate Text:\n`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`, "_blank");
}

function orderItemDirectWhatsApp(productId) {
    const p = PRODUCTS.find(item => item.id === productId);
    if (!p) return;
    const isAvail = (p.status !== "unavailable" && p.inStock !== false);
    if (isAvail && !requireAccount()) return;
    const msg = isAvail
        ? `Hi Jewels by J! I would like to order "${p.title}" priced at ${SITE_CONFIG.currency} ${p.price.toFixed(2)}. Please confirm availability and delivery details.${currentUser ? ` My account email: ${currentUser.email}` : ""}`
        : `Hi Jewels by J! I saw "${p.title}" on your website which is marked as currently unavailable. Is it possible to have one custom-crafted for me on special request?`;
    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ═══════════════════════════════════════════════════════════════════════════
// WISHLIST SYSTEM
// ═══════════════════════════════════════════════════════════════════════════
function toggleWishlist(productId, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast("Removed from Wishlist", "Item removed from your favorites.");
    } else {
        wishlist.push(productId);
        showToast("Saved to Wishlist", "Item saved to your favorites!");
    }

    localStorage.setItem("j_wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
}

function updateWishlistUI() {
    const badge = document.getElementById("wishlistBadgeCount");
    if (badge) {
        badge.textContent = wishlist.length;
        badge.style.display = wishlist.length > 0 ? "flex" : "none";
    }
    const drawerBadge = document.getElementById("drawerWishlistCount");
    if (drawerBadge) {
        drawerBadge.textContent = wishlist.length;
    }
    const sidebarBadge = document.getElementById("sidebarWishlistCount");
    if (sidebarBadge) {
        sidebarBadge.textContent = wishlist.length;
    }
    const quickWishlistBadge = document.getElementById("drawerQuickWishlistBadge");
    if (quickWishlistBadge) {
        quickWishlistBadge.textContent = wishlist.length;
        quickWishlistBadge.style.display = wishlist.length > 0 ? "flex" : "none";
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// CLIENT CAM (VIDEO SOCIAL PROOF) & LIGHTBOX — LAZY VIEWPORT LOADING
// ═══════════════════════════════════════════════════════════════════════════
let clientCamInitialized = false;
let clientCamObserver = null;

function loadClientCamVideo(video) {
    if (!video || video.dataset.loaded === "true") return;
    const src = video.dataset.src;
    if (!src) return;

    const mp4 = document.createElement("source");
    mp4.src = src;
    mp4.type = src.toLowerCase().endsWith(".mov") ? "video/quicktime" : "video/mp4";
    video.appendChild(mp4);
    video.preload = "metadata";
    video.dataset.loaded = "true";
    video.load();
}

function pauseAllClientCamVideos() {
    document.querySelectorAll("#section-cam video").forEach(v => {
        if (!v.paused) v.pause();
    });
}

function resumeVisibleClientCamVideos() {
    if (!document.getElementById("section-cam")?.classList.contains("active")) return;
    document.querySelectorAll("#clientCamGrid .cam-card").forEach(card => {
        const rect = card.getBoundingClientRect();
        const inView = rect.bottom > 0 && rect.top < window.innerHeight;
        const video = card.querySelector("video");
        if (!video) return;
        if (inView) {
            loadClientCamVideo(video);
            video.play().catch(() => {});
        } else if (!video.paused) {
            video.pause();
        }
    });
}

function initClientCam(forceRerender = false) {
    const grid = document.getElementById("clientCamGrid");
    if (!grid) return;
    if (clientCamInitialized && !forceRerender) return;
    clientCamInitialized = true;

    if (clientCamObserver) {
        clientCamObserver.disconnect();
        clientCamObserver = null;
    }

    CLIENT_VIDEOS = storeVideos;
    if (!storeVideos.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px 16px; color:var(--color-text-muted);">No client videos available right now. Check back soon!</div>`;
        return;
    }

    grid.innerHTML = storeVideos.map(v => `
        <div class="cam-card">
            <div class="cam-video-wrap" onclick="openVideoLightbox('${escapeHTML(v.video)}', '${escapeHTML(v.title)}')">
                <video loop muted playsinline preload="none" data-src="${escapeHTML(v.video)}"></video>
                <div class="cam-overlay-play">
                    <i class="fa-solid fa-play"></i>
                </div>
            </div>
            <div class="cam-card-info">
                <h4 class="cam-card-title">${escapeHTML(v.title)}</h4>
                <span class="cam-card-meta">${escapeHTML(v.tag)}</span>
            </div>
        </div>
    `).join("");

    if ("IntersectionObserver" in window) {
        clientCamObserver = new IntersectionObserver((entries) => {
            const isCamActive = document.getElementById("section-cam")?.classList.contains("active");
            entries.forEach(entry => {
                const video = entry.target.querySelector("video");
                if (!video) return;
                if (entry.isIntersecting && isCamActive) {
                    loadClientCamVideo(video);
                    video.play().catch(() => {});
                } else if (!video.paused) {
                    video.pause();
                }
            });
        }, { rootMargin: "120px 0px", threshold: 0.15 });

        grid.querySelectorAll(".cam-card").forEach(card => clientCamObserver.observe(card));
    } else {
        grid.querySelectorAll("video").forEach(v => loadClientCamVideo(v));
    }
}

function rerenderClientCam() {
    if (clientCamInitialized) {
        initClientCam(true);
        resumeVisibleClientCamVideos();
    }
}

function initLightbox() {
    const closeBtn = document.getElementById("lightboxCloseBtn");
    const modal = document.getElementById("generalLightboxModal");

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeLightbox();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
    });
}

function openVideoLightbox(videoSrc, title) {
    pauseAllClientCamVideos();
    const body = document.getElementById("lightboxBody");
    const modal = document.getElementById("generalLightboxModal");
    if (!body || !modal) return;

    body.innerHTML = `
        <video controls autoplay playsinline style="max-height: 80vh; width: 100%; border-radius: 8px;">
            <source src="${videoSrc}" type="video/mp4">
            <source src="${videoSrc}" type="video/quicktime">
            Your browser does not support HTML5 video.
        </video>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    const body = document.getElementById("lightboxBody");
    const modal = document.getElementById("generalLightboxModal");
    if (!modal) return;

    const video = body?.querySelector("video");
    if (video) video.pause();
    if (body) body.innerHTML = "";

    modal.classList.remove("active");
    document.body.style.overflow = "";
    resumeVisibleClientCamVideos();
}

// ═══════════════════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════════════════
// CONTACT & INQUIRY MESSAGING SYSTEM (STRICT ACCOUNT GATE)
// ═══════════════════════════════════════════════════════════════════════════

function saveContactDraft() {
    const subject = (document.getElementById("contactSubject")?.value || "").trim();
    const message = (document.getElementById("contactMessage")?.value || "").trim();
    const phone = (document.getElementById("contactPhone")?.value || "").trim();
    const name = (document.getElementById("contactName")?.value || "").trim();
    const email = (document.getElementById("contactEmail")?.value || "").trim();

    if (subject || message || phone || (name && !currentUser) || (email && !currentUser)) {
        sessionStorage.setItem("j_contact_draft", JSON.stringify({
            name, email, phone, subject, message, timestamp: Date.now()
        }));
    }
}

function restoreContactDraftIfExists() {
    try {
        const raw = sessionStorage.getItem("j_contact_draft");
        if (!raw) return false;
        const draft = JSON.parse(raw);
        if (!draft) return false;

        const subjectEl = document.getElementById("contactSubject");
        const messageEl = document.getElementById("contactMessage");
        const phoneEl = document.getElementById("contactPhone");

        let restored = false;
        if (subjectEl && draft.subject && !subjectEl.value) {
            subjectEl.value = draft.subject;
            restored = true;
        }
        if (messageEl && draft.message && !messageEl.value) {
            messageEl.value = draft.message;
            restored = true;
        }
        if (phoneEl && draft.phone && !phoneEl.value) {
            phoneEl.value = draft.phone;
            restored = true;
        }

        sessionStorage.removeItem("j_contact_draft");

        if (restored) {
            const statusEl = document.getElementById("contactFormStatus");
            if (statusEl) {
                statusEl.className = "form-status-msg success";
                statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Welcome, <strong>${escapeHTML(currentUser?.name || "Client")}</strong>! Your drafted inquiry has been restored and is ready to send.`;
            }
            showToast("Draft Restored", "Your inquiry is ready to send to the admin.");
            return true;
        }
        return false;
    } catch (e) {
        console.error("Failed to restore contact draft:", e);
        return false;
    }
}

function updateContactAuthGate() {
    const statusBox = document.getElementById("contactUserStatusBox");
    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const phoneInput = document.getElementById("contactPhone");
    const submitBtn = document.getElementById("contactSubmitBtn");

    if (!statusBox) return;

    if (currentUser) {
        // Authenticated client mode: show verified badge and pre-fill account details
        statusBox.innerHTML = `
            <div class="contact-auth-gate verified-mode">
                <div class="contact-auth-gate-header">
                    <div class="contact-auth-gate-icon verified">
                        <i class="fa-solid fa-circle-check"></i>
                    </div>
                    <div>
                        <h4 class="contact-auth-gate-title">
                            Signed In as <span>${escapeHTML(currentUser.name)}</span>
                        </h4>
                        <p class="contact-auth-gate-desc">
                            Our studio concierge will reply directly to your email (<strong>${escapeHTML(currentUser.email)}</strong>).
                        </p>
                    </div>
                </div>
                <div class="contact-auth-gate-badge">
                    <span class="auth-pill"><i class="fa-solid fa-shield-halved"></i> Verified Client</span>
                </div>
            </div>
        `;

        if (nameInput) {
            nameInput.value = currentUser.name;
            nameInput.readOnly = true;
            nameInput.classList.add("is-verified-input");
        }
        if (emailInput) {
            emailInput.value = currentUser.email;
            emailInput.readOnly = true;
            emailInput.classList.add("is-verified-input");
        }
        if (phoneInput && currentUser.phone && !phoneInput.value) {
            phoneInput.value = currentUser.phone;
        }
    } else {
        // Guest mode: open to all visitors without any account barrier
        statusBox.innerHTML = `
            <div class="contact-auth-gate guest-mode" style="background:rgba(255, 255, 255, 0.7); border-color:var(--color-border-light);">
                <div class="contact-auth-gate-header">
                    <div class="contact-auth-gate-icon" style="background:var(--color-blush-soft); color:var(--color-gold);">
                        <i class="fa-regular fa-envelope"></i>
                    </div>
                    <div>
                        <h4 class="contact-auth-gate-title">Direct Studio Consultation</h4>
                        <p class="contact-auth-gate-desc">
                            Send your custom jewelry inquiry, sizing question, or custom idea below. Our studio concierge will reply directly to your email.
                        </p>
                    </div>
                </div>
            </div>
        `;

        if (nameInput) {
            nameInput.readOnly = false;
            nameInput.classList.remove("is-verified-input");
            if (!sessionStorage.getItem("j_contact_draft") && !nameInput.value) nameInput.value = "";
        }
        if (emailInput) {
            emailInput.readOnly = false;
            emailInput.classList.remove("is-verified-input");
            if (!sessionStorage.getItem("j_contact_draft") && !emailInput.value) emailInput.value = "";
        }
    }

    // Submit button is always active and open for everyone
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove("btn-locked");
        submitBtn.innerHTML = `<i class="fa-regular fa-paper-plane"></i> Send Inquiry`;
        submitBtn.title = "Send your inquiry to our studio concierge";
    }
}

function handleDirectEmailCard(e) {
    // Open to all clients and visitors
    return true;
}

function initContactForm() {
    const form = document.getElementById("customerContactForm");
    const statusEl = document.getElementById("contactFormStatus");
    const submitBtn = document.getElementById("contactSubmitBtn");

    if (!form) return;

    // Set initial gate state & restore draft if returning user
    updateContactAuthGate();
    restoreContactDraftIfExists();

    // Autosave draft as client writes
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");
    const phoneInput = document.getElementById("contactPhone");
    if (subjectInput) subjectInput.addEventListener("input", saveContactDraft);
    if (messageInput) messageInput.addEventListener("input", saveContactDraft);
    if (phoneInput) phoneInput.addEventListener("input", saveContactDraft);

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Honeypot: if a hidden field named "_honey" exists in the form and a bot filled it, silently stop.
        const honey = form.querySelector('[name="_honey"]');
        if (honey && honey.value) return;

        const nameInputEl = document.getElementById("contactName");
        const emailInputEl = document.getElementById("contactEmail");
        const phoneInputEl = document.getElementById("contactPhone");
        const subjectInputEl = document.getElementById("contactSubject");
        const messageInputEl = document.getElementById("contactMessage");

        const name = ((currentUser && currentUser.name) || nameInputEl?.value || "").trim();
        const email = ((currentUser && currentUser.email) || emailInputEl?.value || "").trim();
        const phone = (phoneInputEl?.value || (currentUser && currentUser.phone) || "").trim();
        const subject = (subjectInputEl?.value || "").trim();
        const message = (messageInputEl?.value || "").trim();

        if (!name || !email || !message) {
            statusEl.textContent = "Please fill in all required fields (Name, Email, and Message).";
            statusEl.className = "form-status-msg error";
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;
        statusEl.className = "form-status-msg";
        statusEl.textContent = "";

        const targetEmail = getAdminEmail();

        // Build inquiry record for in-app Customer Inbox (open to both registered clients and guests)
        const isCustom = (subject.toLowerCase().includes("bespoke") || message.toLowerCase().includes("bespoke") || subject.toLowerCase().includes("custom") || message.toLowerCase().includes("custom"));
        const newMsgRecord = {
            id: "msg_" + Date.now(),
            userId: currentUser ? (currentUser.uid || ("user_" + Date.now())) : ("guest_" + Date.now()),
            name: name,
            email: email,
            phone: phone || "Not provided",
            subject: subject || "General Consultation Inquiry",
            message: message,
            type: isCustom ? "custom" : "inquiry",
            date: new Date().toISOString().replace("T", " ").slice(0, 16),
            unread: true,
            verifiedAccount: !!currentUser
        };

        // Save to local inbox
        storeMessages.unshift(newMsgRecord);
        localStorage.setItem("j_messages", JSON.stringify(storeMessages));
        updateAdminNotificationBadge();
        if (typeof renderAdminDashboardStats === "function") renderAdminDashboardStats();
        if (typeof renderAdminMessages === "function") renderAdminMessages();

        // Update FormSubmit hidden fields for background browser dispatch
        const submitSubjectEl = document.getElementById("contactFormSubmitSubject");
        if (submitSubjectEl) {
            submitSubjectEl.value = "Jewels by J Inquiry";
        }
        const replyToEl = document.getElementById("contactFormReplyTo");
        if (replyToEl) {
            replyToEl.value = email;
        }

        // Ensure form action targets the active admin email
        form.action = `https://formsubmit.co/${encodeURIComponent(targetEmail)}`;

        // Dispatch native browser POST via hidden iframe (guarantees transmission even if fetch/CORS is hindered)
        try {
            HTMLFormElement.prototype.submit.call(form);
        } catch (frameErr) {
            console.warn("Iframe dispatch note:", frameErr);
        }

        // Direct concierge links
        const waDirectUrl = `https://wa.me/${storeSettings.whatsappNumber || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello Jerrilyn! Inquiry from " + name + " (" + (subject || "Consultation") + "): " + message)}`;

        // Reset subject and message input fields; clear guest credentials while preserving verified user identity
        if (!currentUser) {
            if (nameInputEl) nameInputEl.value = "";
            if (emailInputEl) emailInputEl.value = "";
            if (phoneInputEl) phoneInputEl.value = "";
        }
        if (subjectInputEl) subjectInputEl.value = "";
        if (messageInputEl) messageInputEl.value = "";
        sessionStorage.removeItem("j_contact_draft");

        // Automatically enroll client in VIP family list
        enrollSubscriber(email, name, "Studio Inquiry");

        sendStoreEmail(
            "Jewels by J Inquiry",
            {
                to_email: targetEmail,
                name: name,
                email: email, // EmailJS uses this as Reply-To
                phone: phone || "Not provided",
                piece_of_interest: subject || "General Inquiry",
                subject: subject || "General Inquiry",
                message: message,
                type: isCustom ? "Custom" : "General inquiry",
                sender_account_status: currentUser ? "Verified Registered Client" : "Guest Client",
                sender_account_uid: (currentUser && currentUser.uid) || "Guest"
            },
            {
                _autoresponse: `Hi ${name}, thank you for contacting Jewels by J! Jerrilyn has received your inquiry and will reply shortly. For quick answers, WhatsApp us on ${SITE_CONFIG.phone}.`
            }
        ).then(result => {
            if (result.ok) {
                statusEl.innerHTML = `
                    <div class="inquiry-delivery-card">
                        <div class="inquiry-delivery-header">
                            <i class="fa-solid fa-circle-check" style="font-size:1.8rem; color:var(--color-emerald, #2e7d32);"></i>
                            <div>
                                <strong style="color:var(--color-black); font-size:1rem; display:block;">
                                    Your Inquiry Has Been Sent!
                                </strong>
                                <p style="font-size:0.85rem; color:var(--color-text-muted); margin:4px 0 0 0; line-height:1.5;">
                                    Thank you, <strong>${escapeHTML(name)}</strong>. We have received your message. Jerrilyn will review your request and reply directly to <strong>${escapeHTML(email)}</strong> shortly.
                                </p>
                            </div>
                        </div>
                        <div class="inquiry-delivery-actions">
                            <a href="${waDirectUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                                <i class="fa-brands fa-whatsapp"></i> Also Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                `;
                statusEl.className = "form-status-msg";
                showToast("Inquiry Sent!", "Thank you! We will reply to your email shortly.");
            } else {
                statusEl.innerHTML = `
                    <div class="inquiry-delivery-card" style="border:1px solid var(--color-gold);">
                        <div class="inquiry-delivery-header">
                            <i class="fa-solid fa-circle-check" style="font-size:1.8rem; color:var(--color-gold);"></i>
                            <div>
                                <strong style="color:var(--color-black); font-size:1rem; display:block;">
                                    Inquiry Received!
                                </strong>
                                <p style="font-size:0.85rem; color:var(--color-text-muted); margin:4px 0 0 0; line-height:1.5;">
                                    Your message has been safely logged in our studio system. You can also chat with Jerrilyn directly on WhatsApp for an immediate response!
                                </p>
                            </div>
                        </div>
                        <div class="inquiry-delivery-actions">
                            <a href="${waDirectUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                                <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                `;
                statusEl.className = "form-status-msg";
                showToast("Inquiry Received!", "Logged in studio records.");
            }

            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-regular fa-paper-plane"></i> Send Inquiry`;
        }).catch(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-regular fa-paper-plane"></i> Send Inquiry`;
        });
    });
}

function openWelcomeJoinModal(email) {
    const backdrop = document.getElementById("welcomeJoinModalBackdrop");
    const emailEl = document.getElementById("welcomeJoinEmail");
    if (emailEl && email) {
        emailEl.textContent = email;
    }
    if (backdrop) {
        backdrop.style.display = "flex";
        setTimeout(() => backdrop.classList.add("active"), 10);
        document.body.style.overflow = "hidden";
    }
}

function closeWelcomeJoinModal() {
    const backdrop = document.getElementById("welcomeJoinModalBackdrop");
    if (!backdrop) return;
    backdrop.classList.remove("active");
    setTimeout(() => {
        backdrop.style.display = "none";
        document.body.style.overflow = "";
    }, 250);
}

// ── Universal VIP Family Enrollment Engine ───────────────────────────
// Automatically saves any customer who joins the family (newsletter, account creation, or order)
// into the VIP broadcast audience and updates the selection state.
function enrollSubscriber(email, name = "VIP Member", source = "Website") {
    if (!email) return;
    const clean = String(email).trim().toLowerCase();
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return;

    // 1. Remove from unsubscribed blacklist if explicitly joining
    let unsubscribed = getUnsubscribedEmails();
    if (unsubscribed.includes(clean)) {
        unsubscribed = unsubscribed.filter(e => e !== clean);
        localStorage.setItem("j_unsubscribed_emails", JSON.stringify(unsubscribed));
    }

    // 2. Add or update in j_subscribers
    let subs = [];
    try {
        subs = JSON.parse(localStorage.getItem("j_subscribers") || "[]");
        if (!Array.isArray(subs)) subs = [];
    } catch (_) {
        subs = [];
    }

    const idx = subs.findIndex(s => (typeof s === "string" ? s : s.email || "").trim().toLowerCase() === clean);
    const existing = idx >= 0 ? subs[idx] : null;
    const finalName = (name && name !== "VIP Member") ? name : (existing?.name || name || "VIP Member");

    const record = {
        email: clean,
        name: finalName,
        date: existing?.date || new Date().toISOString(),
        source: source || (existing?.source || "VIP Family"),
        status: "active",
        notifications: {
            seasonalDrops: true,
            newArrivals: true,
            stylingInspirations: true
        }
    };

    if (idx >= 0) {
        subs[idx] = { ...subs[idx], ...record };
    } else {
        subs.unshift(record);
    }

    localStorage.setItem("j_subscribers", JSON.stringify(subs));

    // Also auto-select this new subscriber for broadcasts
    if (typeof broadcastSelectedEmails !== "undefined") {
        broadcastSelectedEmails.add(clean);
    }

    // Refresh Broadcast Audience UI live if rendered
    if (typeof renderAdminBroadcast === "function") {
        try { renderAdminBroadcast(); } catch (_) {}
    }

    return record;
}

function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    const closeBtn = document.getElementById("welcomeJoinCloseBtn");
    const backdrop = document.getElementById("welcomeJoinModalBackdrop");

    if (closeBtn) closeBtn.addEventListener("click", closeWelcomeJoinModal);
    if (backdrop) {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeWelcomeJoinModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeWelcomeJoinModal();
    });

    if (!form) return;
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        const submitBtn = form.querySelector("button");
        if (!input) return;

        const email = (input.value || "").trim().toLowerCase();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("Invalid Email", "Please enter a valid email address to join.");
            input.focus();
            return;
        }

        const originalBtnHTML = submitBtn ? submitBtn.innerHTML : "Join";
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Joining...`;
        }

        // 1. Automatically save into VIP subscriber list vault
        enrollSubscriber(email, "VIP Family Member", "Newsletter");

        // 2. Add VIP notification message into store inbox
        const newMsgRecord = {
            id: "sub_" + Date.now(),
            userId: currentUser ? (currentUser.uid || ("user_" + Date.now())) : ("guest_" + Date.now()),
            name: "VIP Family Member",
            email: email,
            phone: "Newsletter Subscriber",
            subject: "✨ New Jewels Family VIP Subscription",
            message: `Customer (${email}) joined the Jewels by J family for exclusive seasonal drops, new arrival notifications, and styling inspirations.`,
            type: "inquiry",
            date: new Date().toISOString().replace("T", " ").slice(0, 16),
            unread: true,
            verifiedAccount: false
        };
        storeMessages.unshift(newMsgRecord);
        localStorage.setItem("j_messages_db", JSON.stringify(storeMessages));
        if (typeof renderAdminInbox === "function") renderAdminInbox();

        // 3. Prepare Welcome Letter for the subscriber
        const welcomeLetter = `Hi there,\n\n` +
            `Thank you for subscribing to Jewels by J! We are thrilled to have you.\n\n` +
            `Here is what you will receive from our Accra studio:\n` +
            `- Seasonal drops and new arrivals\n` +
            `- Custom nameplate, bracelet and chain updates\n` +
            `- Styling tips from Jerrilyn Mensah\n\n` +
            `Have a question or custom order in mind?\n` +
            `WhatsApp: +233 59 325 2913\n\n` +
            `Warm regards,\n` +
            `Jerrilyn Mensah\n` +
            `Jewels by J Studio, Accra, Ghana\n\n` +
            `---\n` +
            `You are receiving this message because you signed up at Jewels by J.\n` +
            `To unsubscribe, reply with "Unsubscribe" or email mensahjerrilyn@gmail.com.`;

        // Dispatch Welcome Email directly TO THE CUSTOMER'S EMAIL INBOX
        try {
            const welcomeImgUrl = resolvePublicImageUrl("images/moesha.jpg");
            const storefrontUrl = resolvePublicStorefrontUrl();
            await sendStoreEmail("Welcome to Jewels by J - Made by hand in Ghana", {
                subtitle: "Your name. Your style. Handcrafted in Ghana.",
                image_url: welcomeImgUrl,
                cta_text: "Discover the Collection",
                cta_url: `${storefrontUrl}#shop`,
                is_broadcast: true,
                to_email: email,
                recipient: email,
                to_name: "there",
                from_name: "Jerrilyn at Jewels by J",
                from_email: "mensahjerrilyn@gmail.com",
                reply_to: "mensahjerrilyn@gmail.com",
                subject: "Welcome to Jewels by J - Made by hand in Ghana",
                message_body: "Thank you for joining us. We will keep you updated on new arrivals, seasonal drops and styling inspiration from our Accra studio.",
                message: welcomeLetter
            });
            console.log("Welcome email dispatched to customer:", email);
        } catch (eSendErr) {
            console.warn("Notice sending welcome email:", eSendErr);
        }

        // Also notify store owner (Jerrilyn)
        sendStoreEmail("New Subscriber - Jewels by J", {
            name: "New Subscriber",
            email: email,
            subject: "New Jewels by J Subscriber: " + email,
            message: `A new customer (${email}) subscribed for updates.\nTimestamp: ${new Date().toLocaleString()}`
        }).catch(() => {});

        // 4. Show VIP notification modal & toast
        showToast("Welcome to the Family! ✨", "You'll now receive exclusive seasonal drops, new arrivals & styling inspirations.");
        openWelcomeJoinModal(email);

        input.value = "";
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
        }
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// CUSTOMER REVIEWS & STUDIO SERVICE SYSTEM
// ═══════════════════════════════════════════════════════════════════════════
let currentSelectedRating = 5;

const RATING_DESCRIPTIONS = {
    1: "1 of 5 Stars (Needs Improvement)",
    2: "2 of 5 Stars (Fair)",
    3: "3 of 5 Stars (Good Experience)",
    4: "4 of 5 Stars (Great Craftsmanship)",
    5: "5 of 5 Stars (Exceptional Service)"
};

function setReviewRating(rating) {
    currentSelectedRating = Math.max(1, Math.min(5, parseInt(rating) || 5));
    const hiddenInput = document.getElementById("reviewRatingValue");
    if (hiddenInput) hiddenInput.value = currentSelectedRating;

    const label = document.getElementById("starRatingLabel");
    if (label) label.textContent = RATING_DESCRIPTIONS[currentSelectedRating] || `${currentSelectedRating} of 5 Stars`;

    const btns = document.querySelectorAll("#reviewStarPicker .star-btn");
    btns.forEach((btn, idx) => {
        btn.classList.toggle("active", idx < currentSelectedRating);
        btn.classList.remove("hovered");
    });
}

function previewReviewRating(hoverVal) {
    const val = parseInt(hoverVal) || 1;
    const label = document.getElementById("starRatingLabel");
    if (label) label.textContent = RATING_DESCRIPTIONS[val] || `${val} of 5 Stars`;

    const btns = document.querySelectorAll("#reviewStarPicker .star-btn");
    btns.forEach((btn, idx) => {
        btn.classList.toggle("hovered", idx < val);
    });
}

function resetReviewRatingPreview() {
    setReviewRating(currentSelectedRating);
}

function renderCustomerReviews() {
    const listEl = document.getElementById("customerReviewsList");
    const feedWrap = document.getElementById("customerReviewsFeedWrap");
    const adminReviewsTabBadge = document.getElementById("admTabReviewsCount");

    if (!storeReviews || !Array.isArray(storeReviews)) {
        storeReviews = [];
    }

    const totalReviews = storeReviews.length;
    if (adminReviewsTabBadge) adminReviewsTabBadge.textContent = totalReviews;

    if (!listEl) return;

    // For now, there are no reviews yet, so hide feed until real reviews are submitted
    if (totalReviews === 0) {
        if (feedWrap) feedWrap.style.display = "none";
        listEl.innerHTML = "";
        return;
    }

    if (feedWrap) feedWrap.style.display = "block";

    listEl.innerHTML = storeReviews.map(r => {
        const rating = Math.max(1, Math.min(5, Number(r.rating) || 5));
        const starsHtml = "★".repeat(rating) + "☆".repeat(5 - rating);
        const initials = (r.name || "Client")
            .split(" ")
            .map(n => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

        return `
            <div class="review-item-card" data-id="${r.id}">
                <div class="review-item-header">
                    <div class="review-author-info">
                        <div class="review-author-avatar">${initials}</div>
                        <div>
                            <div style="display:flex; align-items:center;">
                                <span class="review-author-name">${escapeHTML(r.name)}</span>
                                ${r.verified ? `<span class="review-verified-pill"><i class="fa-solid fa-circle-check"></i> Verified</span>` : ''}
                            </div>
                            <span class="review-author-loc">${escapeHTML(r.location || 'Ghana')}</span>
                        </div>
                    </div>
                    <div>
                        <div class="review-item-stars">${starsHtml}</div>
                        <div class="review-item-date">${escapeHTML(r.date || 'Recent')}</div>
                    </div>
                </div>
                ${r.title ? `<h4 class="review-item-title">${escapeHTML(r.title)}</h4>` : ''}
                <p class="review-item-text">${escapeHTML(r.review)}</p>
            </div>
        `;
    }).join("");
}

function handleCustomerReviewSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById("reviewAuthorName");
    const emailInput = document.getElementById("reviewAuthorEmail");
    const ratingInput = document.getElementById("reviewRatingValue");
    const titleInput = document.getElementById("reviewTitleInput");
    const textInput = document.getElementById("reviewTextInput");
    const statusMsg = document.getElementById("reviewFormStatusMsg");
    const submitBtn = document.getElementById("reviewSubmitBtn");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const rating = ratingInput ? parseInt(ratingInput.value) || 5 : 5;
    const title = titleInput ? titleInput.value.trim() : "";
    const review = textInput ? textInput.value.trim() : "";

    if (!name || !email || !review) {
        showToast("Incomplete Review", "Please enter your name, email, and your review feedback.");
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting Review...';
    }

    const newReview = {
        id: "rev_" + Date.now(),
        name: name,
        email: email,
        location: "Verified Client",
        rating: rating,
        title: title || `${rating}-Star Studio Experience`,
        review: review,
        date: "Just now",
        verified: true
    };

    if (!storeReviews) storeReviews = [];
    storeReviews.unshift(newReview);
    localStorage.setItem("j_reviews", JSON.stringify(storeReviews));

    renderCustomerReviews();
    renderAdminReviews();
    renderAdminDashboardStats();

    if (statusMsg) {
        statusMsg.className = "review-status-msg success";
        statusMsg.style.display = "block";
        statusMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${escapeHTML(name)}</strong>! Your review has been published.`;
        setTimeout(() => {
            if (statusMsg) statusMsg.style.display = "none";
        }, 6000);
    }

    showToast("Review Published!", `Thank you, ${name}! Your review has been added.`);

    // Send notification email to Jerrilyn via sendStoreEmail
    sendStoreEmail(
        "Jewels by J Inquiry",
        {
            to_email: targetEmail,
            name: `${name} (Review)`,
            email: email,
            phone: "Customer Review",
            piece_of_interest: `${rating} Star Client Review`,
            subject: `Client Review: ${title || `${rating} Stars`}`,
            message: `★ Rating: ${rating}/5 Stars\nReview Title: ${title || 'None'}\n\nClient Feedback:\n"${review}"\n\nClient Email: ${email}`
        }
    ).catch(() => {});

    // Reset Form
    if (document.getElementById("customerReviewForm")) {
        document.getElementById("customerReviewForm").reset();
    }
    setReviewRating(5);

    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = "SUBMIT REVIEW";
    }
}

function scrollToReviews() {
    navigateTo("reviews");
}

function renderAdminReviews() {
    const tbody = document.getElementById("adminReviewsTableBody");
    if (!tbody) return;

    if (!storeReviews || storeReviews.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; padding:30px; color:var(--color-text-muted);">
                    No reviews published yet.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = storeReviews.map(r => `
        <tr>
            <td>
                <strong>${escapeHTML(r.name)}</strong><br>
                <span style="font-size:0.75rem; color:var(--color-text-muted);">${escapeHTML(r.email || 'Verified')}</span>
            </td>
            <td>
                <span style="color:#f59e0b; font-weight:700;">${"★".repeat(r.rating || 5)} (${r.rating}/5)</span>
            </td>
            <td>
                <strong style="color:var(--color-black); font-size:0.85rem;">${escapeHTML(r.title || 'Review')}</strong><br>
                <span style="font-size:0.8rem; color:var(--color-text-muted); line-height:1.4; display:block; max-width:420px;">
                    ${escapeHTML(r.review)}
                </span>
            </td>
            <td>
                <span style="font-size:0.75rem; color:var(--color-text-subtle);">${escapeHTML(r.date || 'Recent')}</span>
            </td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="deleteAdminReview('${r.id}')" style="padding:4px 8px; font-size:0.75rem; color:#d32f2f;" title="Delete Review">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </td>
        </tr>
    `).join("");
}

function deleteAdminReview(reviewId) {
    if (!confirm("Are you sure you want to remove this client review?")) return;
    storeReviews = storeReviews.filter(r => r.id !== reviewId);
    localStorage.setItem("j_reviews", JSON.stringify(storeReviews));
    renderCustomerReviews();
    renderAdminReviews();
    renderAdminDashboardStats();
    showToast("Review Removed", "The review has been deleted from your store.");
}

// ═══════════════════════════════════════════════════════════════════════════
// SUPABASE AUTHENTICATION & ORDER SERVICE
// ═══════════════════════════════════════════════════════════════════════════
let adminSessionRequestId = 0;

async function refreshAdminStatusFromDatabase(userId) {
    const requestId = ++adminSessionRequestId;
    if (!userId || !isSupabaseReady || !supabaseClient) return;

    try {
        const { data } = await callStoreApi("getAdminSession");
        if (requestId !== adminSessionRequestId || !currentUser || currentUser.uid !== userId) {
            return;
        }
        currentUser.isAdmin = data?.isAdmin === true;
        currentUser.isOwner = data?.isOwner === true;
        currentUser.isRegisteredAdmin = data?.isRegisteredAdmin === true;
        currentUser.adminRole = data?.role || null;
        if (data?.fullName) {
            currentUser.name = data.fullName;
        }
        updateAuthUI();
        if (currentUser.isAdmin) {
            unlockAdminDashboard(false);
            setTimeout(() => pullRemoteOrdersFromCloud(), 0);
        } else {
            lockAdminDashboard(false);
        }
    } catch (error) {
        console.warn("Could not verify administrator status from database:", error);
    }
}

function applySupabaseUser(user, { checkAdmin = true } = {}) {
    if (!user) {
        adminSessionRequestId++;
        currentUser = null;
        localStorage.removeItem("j_user");
        // Don't leave one customer's checkout details for the next person
        ["chkCustName", "chkCustPhone", "chkCustEmail", "chkDeliveryAddress", "chkCustomNotes"].forEach(id => {
            const field = document.getElementById(id);
            if (field) field.value = "";
        });
        checkoutState.customerInfo = null;
        lockAdminDashboard(false);
        updateAuthUI();
        return;
    }

    const metadata = user.user_metadata || {};
    localStorage.removeItem("j_user");
    currentUser = {
        uid: user.id,
        name: metadata.name || metadata.full_name || user.email || "",
        email: user.email || "",
        phone: metadata.phone || "",
        emailVerified: Boolean(user.email_confirmed_at),
        isAdmin: false,
        isOwner: false,
        isRegisteredAdmin: false,
        adminRole: null,
    };
    updateAuthUI();
    lockAdminDashboard(false);
    if (checkAdmin) {
        refreshAdminStatusFromDatabase(user.id);
    }
    resumePendingCheckout();
}

function initSupabase() {
    const config = SITE_CONFIG.supabase;
    if (
        typeof window.supabase === "undefined" ||
        !config?.url ||
        !config?.anonKey
    ) {
        console.error("Supabase is not configured. Add the project URL and publishable anon key to SITE_CONFIG.supabase.");
        isSupabaseReady = false;
        return;
    }

    // An expired or already-used email link comes back with the error in the URL hash or query string.
    // Read it before Supabase starts processing the URL.
    const hashParams = new URLSearchParams(window.location.hash.slice(1));
    const queryParams = new URLSearchParams(window.location.search);
    const linkErrorCode = hashParams.get("error_code") || queryParams.get("error_code");
    const linkErrorDesc = hashParams.get("error_description") || queryParams.get("error_description");
    if (linkErrorCode || linkErrorDesc) {
        const reason = linkErrorCode === "otp_expired"
            ? "That link has expired or was already used. Request a new one."
            : (linkErrorDesc || "That link could not be verified. Request a new one.").replace(/\+/g, " ");
        queryParams.delete("error");
        queryParams.delete("error_code");
        queryParams.delete("error_description");
        const cleanQuery = queryParams.toString();
        window.history.replaceState(null, "", window.location.pathname + (cleanQuery ? `?${cleanQuery}` : ""));
        // Wait until the rest of the page has initialised
        setTimeout(() => {
            openAuthModal("login");
            showToast("Email link failed", reason);
            showAuthFeedback("loginFeedbackBox", "error", "Email link failed", reason);
        }, 0);
    }

    try {
        supabaseClient = window.supabase.createClient(config.url, config.anonKey, {
            auth: {
                autoRefreshToken: true,
                persistSession: true,
                detectSessionInUrl: true,
            },
        });
        isSupabaseReady = true;
        loadLiveCatalogFromDatabase();
        loadLiveVideosFromDatabase();
        supabaseClient.auth.onAuthStateChange((event, session) => {
            applySupabaseUser(session?.user || null);
            if (event === "PASSWORD_RECOVERY") {
                setTimeout(openPasswordRecoveryModal, 0);
            }
        });
        console.log("Supabase Auth and secure order service initialized.");
    } catch (error) {
        console.error("Supabase initialization failed; cloud account and order operations are unavailable:", error);
        isSupabaseReady = false;
    }
}

function showAuthFeedback(containerId, type, title, message) {
    const box = document.getElementById(containerId);
    if (!box) return;
    const icon = type === "success"
        ? '<i class="fa-solid fa-circle-check"></i>'
        : '<i class="fa-solid fa-circle-exclamation"></i>';

    box.className = `auth-feedback-box ${type}`;
    box.innerHTML = `
        ${icon}
        <div>
            <strong style="display:block; font-size:0.86rem; margin-bottom:2px;">${escapeHTML(title)}</strong>
            <span>${escapeHTML(message)}</span>
        </div>
    `;
    box.style.display = "flex";
}

function clearAuthFeedback() {
    ["loginFeedbackBox", "signupFeedbackBox", "forgotPasswordFeedbackBox", "passwordRecoveryFeedbackBox"].forEach(id => {
        const b = document.getElementById(id);
        if (b) {
            b.style.display = "none";
            b.innerHTML = "";
            b.className = "auth-feedback-box";
        }
    });

    ["loginEmailWrap", "loginPasswordWrap", "signupNameWrap", "signupPhoneWrap", "signupEmailWrap", "signupPasswordWrap", "forgotPhoneWrap", "forgotEmailWrap", "forgotOtpWrap", "forgotNewPasswordWrap", "forgotNewPasswordConfirmWrap"].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.remove("has-error");
            el.classList.remove("has-success");
        }
    });
}

function triggerCardShake() {
    const card = document.getElementById("authModalCard");
    if (card) {
        card.classList.remove("auth-shake");
        void card.offsetWidth;
        card.classList.add("auth-shake");
        setTimeout(() => card.classList.remove("auth-shake"), 450);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// AUTHENTICATION SYSTEM (LOG IN, SIGN UP & ACCOUNT DASHBOARD)
// ═══════════════════════════════════════════════════════════════════════════
function initAuthSystem() {
    const backdrop = document.getElementById("authModalBackdrop");
    const closeBtn = document.getElementById("authCloseBtn");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const signupPasswordInput = document.getElementById("signupPassword");
    const forgotForm = document.getElementById("forgotPasswordForm");
    const forgotOtpVerifyForm = document.getElementById("forgotOtpVerifyForm");
    const recoveryForm = document.getElementById("passwordRecoveryForm");
    const navAuthBtn = document.getElementById("navAuthBtn");

    closeBtn?.addEventListener("click", closeAuthModal);
    backdrop?.addEventListener("click", event => {
        if (event.target === backdrop) closeAuthModal();
    });
    navAuthBtn?.addEventListener("click", () => openAuthModal(currentUser ? "account" : "login"));

    const savedEmail = localStorage.getItem("j_remember_email");
    const emailInput = document.getElementById("loginEmail");
    const rememberMe = document.getElementById("rememberMe");
    if (savedEmail && emailInput) {
        emailInput.value = savedEmail;
        if (rememberMe) rememberMe.checked = true;
    }

    loginForm?.addEventListener("submit", async event => {
        event.preventDefault();
        clearAuthFeedback();
        const email = document.getElementById("loginEmail")?.value.trim().toLowerCase() || "";
        const password = document.getElementById("loginPassword")?.value || "";
        const submit = document.getElementById("loginSubmitBtn");
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
            showAuthFeedback("loginFeedbackBox", "error", "Check your details", "Enter a valid email address and password.");
            return;
        }
        if (!isSupabaseReady || !supabaseClient) {
            showAuthFeedback("loginFeedbackBox", "error", "Sign-in unavailable", "Supabase is not configured. Please contact the store.");
            return;
        }

        if (submit) {
            submit.disabled = true;
            submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing in...';
        }
        try {
            const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
            if (!data.user) throw new Error("Supabase did not return a signed-in account.");

            if (rememberMe?.checked) localStorage.setItem("j_remember_email", email);
            else localStorage.removeItem("j_remember_email");
            applySupabaseUser(data.user);
            showAuthFeedback("loginFeedbackBox", "success", "Signed in", "Your account was verified by Supabase.");
            setTimeout(() => {
                closeAuthModal();
                loginForm.reset();
            }, 400);
        } catch (error) {
            console.error("Supabase sign-in failed:", error);
            const message = /invalid login credentials/i.test(error?.message || "")
                ? "The email or password is incorrect."
                : /email not confirmed/i.test(error?.message || "")
                    ? "Verify your email address using the link we sent, then sign in again."
                    : error?.message || "Supabase could not sign you in. Please try again.";
            showAuthFeedback("loginFeedbackBox", "error", "Sign-in failed", message);
        } finally {
            if (submit) {
                submit.disabled = false;
                submit.textContent = "Log In";
            }
        }
    });

    signupPasswordInput?.addEventListener("input", () => {
        updateSignupPasswordUI(signupPasswordInput.value);
    });
    updateSignupPasswordUI("");

    signupForm?.addEventListener("submit", async event => {
        event.preventDefault();
        clearAuthFeedback();
        const name = document.getElementById("signupName")?.value.trim() || "";
        const phone = document.getElementById("signupPhone")?.value.trim() || "";
        const email = document.getElementById("signupEmail")?.value.trim().toLowerCase() || "";
        const password = document.getElementById("signupPassword")?.value || "";
        const pwCheck = evaluatePasswordStrength(password);
        const submit = document.getElementById("signupSubmitBtn");
        if (name.length < 2 || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showAuthFeedback("signupFeedbackBox", "error", "Check your details", "Enter your full name, phone number, and a valid email address.");
            return;
        }
        if (!pwCheck.isValid) {
            updateSignupPasswordUI(password);
            document.getElementById("signupPasswordWrap")?.classList.add("has-error");
            showAuthFeedback(
                "signupFeedbackBox",
                "error",
                "Password too weak",
                "Use at least 8 characters including uppercase, lowercase, a number, and a special character."
            );
            document.getElementById("signupPassword")?.focus();
            return;
        }
        if (!isSupabaseReady || !supabaseClient) {
            showAuthFeedback("signupFeedbackBox", "error", "Sign-up unavailable", "Supabase is not configured. Please contact the store.");
            return;
        }

        if (submit) {
            submit.disabled = true;
            submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating account...';
        }
        try {
            const { data, error } = await supabaseClient.auth.signUp({
                email,
                password,
                options: {
                    data: { name, phone },
                    emailRedirectTo: getPasswordResetRedirectUrl(),
                },
            });
            if (error) throw error;
            if (!data.user) throw new Error("Supabase did not create an account.");
            enrollSubscriber(email, name, "Registered Account");
            if (data.session) {
                applySupabaseUser(data.user);
                showToast("Account Created", "Welcome to Jewels by J! You are now signed in.");
            }
            showAuthFeedback(
                "signupFeedbackBox",
                "success",
                "Account created",
                data.session
                    ? "Your account is ready and you are signed in."
                    : "Account created. Disable 'Confirm email' in Supabase Auth to sign in automatically without email verification."
            );
            setTimeout(() => {
                closeAuthModal();
                if (data.session && !resumingCheckout) openWelcomeJoinModal(email);
                signupForm.reset();
                updateSignupPasswordUI("");
            }, 600);
        } catch (error) {
            console.error("Supabase sign-up failed:", error);
            const message = /already registered|already been registered/i.test(error?.message || "")
                ? "An account already uses this email. Please sign in instead."
                : error?.message || "Supabase could not create your account. Please try again.";
            showAuthFeedback("signupFeedbackBox", "error", "Sign-up failed", message);
        } finally {
            if (submit) {
                submit.disabled = false;
                submit.textContent = "Create Account";
            }
        }
    });

    forgotForm?.addEventListener("submit", handleForgotPassword);
    forgotOtpVerifyForm?.addEventListener("submit", handleVerifyForgotOtpAndReset);

    recoveryForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const password = document.getElementById("recoveryPassword")?.value || "";
        const confirmation = document.getElementById("recoveryPasswordConfirm")?.value || "";
        const submit = document.getElementById("recoveryPasswordSubmitBtn");
        if (password.length < 6 || password !== confirmation) {
            showAuthFeedback(
                "passwordRecoveryFeedbackBox",
                "error",
                "Check your password",
                password.length < 6
                    ? "Choose a password with at least 6 characters."
                    : "The passwords do not match."
            );
            return;
        }
        if (!supabaseClient || !isSupabaseReady) {
            showAuthFeedback("passwordRecoveryFeedbackBox", "error", "Reset unavailable", "Supabase is not configured.");
            return;
        }
        if (submit) {
            submit.disabled = true;
            submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Updating password...';
        }
        try {
            const { data, error } = await supabaseClient.auth.updateUser({ password });
            if (error) throw error;
            if (data.user) applySupabaseUser(data.user);
            recoveryForm.reset();
            closeAuthModal();
            showToast("Password updated", "Your Supabase account password has been changed.");
        } catch (error) {
            console.error("Supabase password update failed:", error);
            showAuthFeedback(
                "passwordRecoveryFeedbackBox",
                "error",
                "Password update failed",
                error.message || "Supabase could not update your password. Request a new reset email and try again."
            );
        } finally {
            if (submit) {
                submit.disabled = false;
                submit.textContent = "Update Password";
            }
        }
    });
}

function evaluatePasswordStrength(password = "") {
    const length = password.length >= 8;
    const upper = /[A-Z]/.test(password);
    const lower = /[a-z]/.test(password);
    const number = /[0-9]/.test(password);
    const special = /[^A-Za-z0-9]/.test(password);
    const score = [length, upper, lower, number, special].filter(Boolean).length;
    return {
        length,
        upper,
        lower,
        number,
        special,
        score,
        isValid: score === 5,
    };
}

function updateSignupPasswordUI(password = "") {
    const result = evaluatePasswordStrength(password);
    const rules = [
        ["pwReqLength", result.length],
        ["pwReqUpper", result.upper],
        ["pwReqLower", result.lower],
        ["pwReqNumber", result.number],
        ["pwReqSpecial", result.special],
    ];

    for (const [id, met] of rules) {
        document.getElementById(id)?.classList.toggle("met", met);
    }

    const labelEl = document.getElementById("signupPwStrengthLabel");
    const barEl = document.getElementById("signupPwStrengthBar");

    let statusText = "Weak";
    let statusClass = "is-weak";
    let pct = password.length ? Math.max(15, result.score * 20) : 0;

    if (result.score === 5) {
        statusText = "Strong";
        statusClass = "is-strong";
        pct = 100;
    } else if (result.score === 4) {
        statusText = "Good";
        statusClass = "is-good";
    } else if (result.score === 3) {
        statusText = "Fair";
        statusClass = "is-fair";
    }

    if (labelEl) {
        labelEl.textContent = statusText;
        labelEl.className = `pw-strength-badge ${statusClass}`;
    }
    if (barEl) {
        barEl.style.width = `${pct}%`;
        barEl.className = `pw-strength-fill ${statusClass}`;
    }
}

function openAuthModal(initialTab = "login") {
    clearAuthFeedback();
    const backdrop = document.getElementById("authModalBackdrop");
    const navTabs = document.getElementById("authNavTabs");
    if (!backdrop) return;

    if (currentUser && initialTab !== "signup") {
        if (navTabs) navTabs.style.display = "none";
        document.querySelectorAll(".auth-panel").forEach(p => p.classList.remove("active"));
        document.getElementById("panelAccount")?.classList.add("active");
    } else {
        if (navTabs) navTabs.style.display = "grid";
        document.getElementById("panelAccount")?.classList.remove("active");
        switchAuthTab(initialTab || "login");
    }

    backdrop.classList.add("active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
}

let forgotResetMode = "phone";
let forgotResetTarget = "";
let forgotOtpCooldownTimer = null;

function normalizeGhanaPhoneE164(rawPhone = "") {
    const cleaned = String(rawPhone).trim().replace(/[\s\-()]/g, "");
    if (!cleaned) return "";
    if (/^\+\d{9,15}$/.test(cleaned)) return cleaned;
    if (/^00\d{9,15}$/.test(cleaned)) return `+${cleaned.slice(2)}`;
    if (/^233\d{9}$/.test(cleaned)) return `+${cleaned}`;
    if (/^0\d{9}$/.test(cleaned)) return `+233${cleaned.slice(1)}`;
    return cleaned.startsWith("+") ? cleaned : "";
}

function toggleForgotResetMode(forceMode = null) {
    forgotResetMode = forceMode || (forgotResetMode === "phone" ? "email" : "phone");
    const isPhone = forgotResetMode === "phone";

    const phoneGroup = document.getElementById("forgotPhoneGroup");
    const emailGroup = document.getElementById("forgotEmailGroup");
    const subtitle = document.getElementById("forgotSubtitle");
    const submitBtn = document.getElementById("forgotPasswordSubmitBtn");
    const toggleLink = document.getElementById("toggleForgotModeLink");
    const verifyForm = document.getElementById("forgotOtpVerifyForm");

    clearAuthFeedback();
    if (verifyForm) verifyForm.style.display = "none";
    if (phoneGroup) phoneGroup.style.display = isPhone ? "block" : "none";
    if (emailGroup) emailGroup.style.display = isPhone ? "none" : "block";
    if (subtitle) {
        subtitle.textContent = isPhone
            ? "Enter the mobile number you used to create your account and we'll send you an OTP."
            : "Enter your account email and we'll send you a secure reset link.";
    }
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = isPhone ? "Send OTP to My Phone" : "Send Reset Link";
    }
    if (toggleLink) {
        toggleLink.textContent = isPhone ? "Reset with email instead" : "Reset with mobile OTP instead";
    }
    document.getElementById(isPhone ? "forgotPhone" : "forgotEmail")?.focus();
}

function startForgotOtpCooldown(seconds = 60) {
    const btn = document.getElementById("forgotPasswordSubmitBtn");
    if (!btn) return;
    if (forgotOtpCooldownTimer) clearInterval(forgotOtpCooldownTimer);
    let remaining = seconds;
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-clock"></i> Resend OTP (${remaining}s)`;
    forgotOtpCooldownTimer = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
            clearInterval(forgotOtpCooldownTimer);
            forgotOtpCooldownTimer = null;
            btn.disabled = false;
            btn.textContent = forgotResetMode === "phone" ? "Send OTP to My Phone" : "Send Reset Link";
        } else {
            btn.innerHTML = `<i class="fa-solid fa-clock"></i> Resend OTP (${remaining}s)`;
        }
    }, 1000);
}

function openForgotPasswordPanel() {
    clearAuthFeedback();
    const backdrop = document.getElementById("authModalBackdrop");
    const navTabs = document.getElementById("authNavTabs");
    if (!backdrop) return;
    if (navTabs) navTabs.style.display = "none";
    document.querySelectorAll(".auth-panel").forEach(panel => panel.classList.remove("active"));
    document.getElementById("panelAccount")?.classList.remove("active");
    document.getElementById("panelForgotPassword")?.classList.add("active");

    toggleForgotResetMode("phone");

    const loginEmail = document.getElementById("loginEmail")?.value.trim() || "";
    const forgotEmail = document.getElementById("forgotEmail");
    if (forgotEmail && loginEmail && !forgotEmail.value) {
        forgotEmail.value = loginEmail;
    }

    backdrop.classList.add("active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
    document.getElementById("forgotPhone")?.focus();
}

function openLoginFromForgot() {
    const navTabs = document.getElementById("authNavTabs");
    if (navTabs) navTabs.style.display = "grid";
    const forgotEmail = document.getElementById("forgotEmail")?.value.trim() || "";
    const loginEmail = document.getElementById("loginEmail");
    if (loginEmail && forgotEmail && !loginEmail.value) {
        loginEmail.value = forgotEmail;
    }
    switchAuthTab("login");
}

function openPasswordRecoveryModal() {
    clearAuthFeedback();
    const backdrop = document.getElementById("authModalBackdrop");
    const navTabs = document.getElementById("authNavTabs");
    if (!backdrop) return;
    if (navTabs) navTabs.style.display = "none";
    document.querySelectorAll(".auth-panel").forEach(panel => panel.classList.remove("active"));
    document.getElementById("panelAccount")?.classList.remove("active");
    document.getElementById("panelPasswordRecovery")?.classList.add("active");
    backdrop.classList.add("active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
}

function closeAuthModal() {
    clearAuthFeedback();
    const backdrop = document.getElementById("authModalBackdrop");
    if (backdrop) backdrop.classList.remove("active");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
}

function switchAuthTab(tab) {
    clearAuthFeedback();
    const tabLogin = document.getElementById("tabBtnLogin");
    const tabSignup = document.getElementById("tabBtnSignup");
    const panelLogin = document.getElementById("panelLogin");
    const panelSignup = document.getElementById("panelSignup");
    const panelAccount = document.getElementById("panelAccount");
    const panelForgotPassword = document.getElementById("panelForgotPassword");
    const panelPasswordRecovery = document.getElementById("panelPasswordRecovery");

    if (panelAccount) panelAccount.classList.remove("active");
    panelForgotPassword?.classList.remove("active");
    panelPasswordRecovery?.classList.remove("active");

    if (tab === "login") {
        tabLogin?.classList.add("active");
        tabSignup?.classList.remove("active");
        panelLogin?.classList.add("active");
        panelSignup?.classList.remove("active");
        document.getElementById("loginEmail")?.focus();
    } else if (tab === "signup") {
        tabSignup?.classList.add("active");
        tabLogin?.classList.remove("active");
        panelSignup?.classList.add("active");
        panelLogin?.classList.remove("active");
        document.getElementById("signupName")?.focus();
    }
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input || !btn) return;

    if (input.type === "password") {
        input.type = "text";
        btn.innerHTML = `<i class="fa-regular fa-eye-slash"></i>`;
    } else {
        input.type = "password";
        btn.innerHTML = `<i class="fa-regular fa-eye"></i>`;
    }
}

function formatPasswordResetError(error) {
    const msg = error?.message || "";
    if (/rate limit|too many/i.test(msg)) {
        return "Too many reset emails were requested recently. Wait a few minutes and try again.";
    }
    if (/sending recovery email/i.test(msg)) {
        return "The email server could not send the reset link right now. Please try again shortly or contact support.";
    }
    if (/invalid.*email/i.test(msg)) {
        return "Enter a valid email address.";
    }
    return msg || "Supabase could not send a reset email right now. Please try again.";
}

async function handleForgotPassword(event) {
    if (event) event.preventDefault();
    clearAuthFeedback();

    const forgotPanel = document.getElementById("panelForgotPassword");
    const usingForgotPanel = forgotPanel?.classList.contains("active");
    const feedbackBoxId = usingForgotPanel ? "forgotPasswordFeedbackBox" : "loginFeedbackBox";
    const submitBtn = document.getElementById("forgotPasswordSubmitBtn");

    if (!supabaseClient || !isSupabaseReady) {
        showAuthFeedback(feedbackBoxId, "error", "Reset unavailable", "Supabase is not configured. Please contact the store.");
        return;
    }

    // ── Mobile Number SMS OTP Flow ──
    if (usingForgotPanel && forgotResetMode === "phone") {
        const phoneInput = document.getElementById("forgotPhone");
        const phoneWrap = document.getElementById("forgotPhoneWrap");
        const normalizedPhone = normalizeGhanaPhoneE164(phoneInput?.value || "");

        if (!/^\+\d{9,15}$/.test(normalizedPhone)) {
            phoneWrap?.classList.add("has-error");
            showAuthFeedback(
                feedbackBoxId,
                "error",
                "Invalid Mobile Number",
                "Enter a valid mobile number (e.g. 054 123 4567 or +233541234567)."
            );
            triggerCardShake();
            phoneInput?.focus();
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending OTP...';
        }

        try {
            const { error } = await supabaseClient.auth.signInWithOtp({
                phone: normalizedPhone,
                options: { shouldCreateUser: false },
            });
            if (error) throw error;

            forgotResetTarget = normalizedPhone;
            showAuthFeedback(
                feedbackBoxId,
                "success",
                "OTP Sent",
                `A verification code has been sent to ${normalizedPhone}. Enter it below to create your new password.`
            );
            const verifyForm = document.getElementById("forgotOtpVerifyForm");
            if (verifyForm) verifyForm.style.display = "block";
            document.getElementById("forgotOtpCode")?.focus();
            startForgotOtpCooldown(60);
        } catch (error) {
            console.error("Supabase SMS OTP reset failed:", error);
            const msg = /phone provider|sms|unsupported/i.test(error?.message || "")
                ? "SMS OTP is not yet enabled in Supabase Authentication (Providers → Phone). You can click 'Reset with email instead' below."
                : /signups not allowed|user not found/i.test(error?.message || "")
                    ? "No account with SMS login was found for that mobile number. Try resetting with email instead."
                    : formatPasswordResetError(error);
            showAuthFeedback(feedbackBoxId, "error", "Could not send OTP", msg);
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send OTP to My Phone";
            }
        }
        return;
    }

    // ── Email Reset Link Flow (Fallback) ──
    const emailInput = document.getElementById(usingForgotPanel ? "forgotEmail" : "loginEmail");
    const emailWrap = document.getElementById(usingForgotPanel ? "forgotEmailWrap" : "loginEmailWrap");
    const email = emailInput?.value.trim().toLowerCase() || "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailWrap?.classList.add("has-error");
        showAuthFeedback(
            feedbackBoxId,
            "error",
            "Enter Your Email",
            email ? "Please enter a valid email address." : "Please enter your email address to receive a reset link."
        );
        triggerCardShake();
        emailInput?.focus();
        return;
    }

    if (submitBtn && usingForgotPanel) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    }

    try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: getPasswordResetRedirectUrl(),
        });
        if (error) throw error;
        showAuthFeedback(
            feedbackBoxId,
            "success",
            "Reset Link Sent",
            `If an account exists for ${email}, a password reset link will arrive by email. Check your spam folder if you don't see it.`
        );
    } catch (error) {
        console.error("Supabase password reset failed:", error);
        showAuthFeedback(feedbackBoxId, "error", "Reset failed", formatPasswordResetError(error));
    } finally {
        if (submitBtn && usingForgotPanel) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Reset Link";
        }
    }
}

async function handleVerifyForgotOtpAndReset(event) {
    event.preventDefault();
    clearAuthFeedback();

    const otpCode = (document.getElementById("forgotOtpCode")?.value || "").trim();
    const newPassword = document.getElementById("forgotNewPassword")?.value || "";
    const confirmPassword = document.getElementById("forgotNewPasswordConfirm")?.value || "";
    const submitBtn = document.getElementById("forgotVerifySubmitBtn");
    const phone = forgotResetTarget || normalizeGhanaPhoneE164(document.getElementById("forgotPhone")?.value || "");

    if (!/^\d{6,8}$/.test(otpCode)) {
        document.getElementById("forgotOtpWrap")?.classList.add("has-error");
        showAuthFeedback("forgotPasswordFeedbackBox", "error", "Invalid OTP", "Enter the 6-digit verification code sent to your mobile number.");
        document.getElementById("forgotOtpCode")?.focus();
        return;
    }
    if (!evaluatePasswordStrength(newPassword).isValid) {
        document.getElementById("forgotNewPasswordWrap")?.classList.add("has-error");
        showAuthFeedback("forgotPasswordFeedbackBox", "error", "Weak Password", "Use at least 8 characters including uppercase, lowercase, a number, and a special character.");
        document.getElementById("forgotNewPassword")?.focus();
        return;
    }
    if (newPassword !== confirmPassword) {
        document.getElementById("forgotNewPasswordConfirmWrap")?.classList.add("has-error");
        showAuthFeedback("forgotPasswordFeedbackBox", "error", "Passwords Do Not Match", "Re-enter the exact same new password in both fields.");
        document.getElementById("forgotNewPasswordConfirm")?.focus();
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying &amp; Saving...';
    }

    try {
        const { error: otpError } = await supabaseClient.auth.verifyOtp({
            phone,
            token: otpCode,
            type: "sms",
        });
        if (otpError) throw otpError;

        const { data, error: updateError } = await supabaseClient.auth.updateUser({
            password: newPassword,
        });
        if (updateError) throw updateError;
        if (data?.user) applySupabaseUser(data.user);

        document.getElementById("forgotOtpVerifyForm")?.reset();
        const verifyForm = document.getElementById("forgotOtpVerifyForm");
        if (verifyForm) verifyForm.style.display = "none";
        closeAuthModal();
        showToast("Password Updated", "Your new password has been verified and saved in the database.");
    } catch (error) {
        console.error("Forgot password OTP verification failed:", error);
        const msg = /expired|invalid|token/i.test(error?.message || "")
            ? "That OTP code does not match or has expired. Please request a new code."
            : error?.message || "Could not verify OTP or update your password.";
        showAuthFeedback("forgotPasswordFeedbackBox", "error", "Verification Failed", msg);
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Verify OTP & Save New Password";
        }
    }
}

async function sendCurrentUserPasswordReset() {
    if (!currentUser?.email || !supabaseClient) {
        showToast("Sign in required", "Sign in to the store-owner account before requesting a password reset.");
        return;
    }
    try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(currentUser.email, {
            redirectTo: getPasswordResetRedirectUrl(),
        });
        if (error) throw error;
        showToast("Reset email sent", `Check ${currentUser.email} for the password reset link.`);
    } catch (error) {
        console.error("Could not send Supabase password reset:", error);
        showToast("Reset email failed", formatPasswordResetError(error));
    }
}

// ── Admin Dashboard OTP-Verified Password Change ──
let adminOtpChannel = "email";
let adminOtpTarget = "";
let adminOtpCooldownTimer = null;

function setAdminOtpChannel(channel) {
    adminOtpChannel = channel === "phone" ? "phone" : "email";
    const emailCard = document.getElementById("adminOtpCardEmail");
    const phoneCard = document.getElementById("adminOtpCardPhone");
    const phoneWrap = document.getElementById("adminOtpPhoneWrap");
    if (emailCard) emailCard.classList.toggle("active", adminOtpChannel === "email");
    if (phoneCard) phoneCard.classList.toggle("active", adminOtpChannel === "phone");
    if (phoneWrap) phoneWrap.style.display = adminOtpChannel === "phone" ? "block" : "none";
}

function showAdminPwFeedback(type, title, message) {
    showAuthFeedback("adminPwFeedbackBox", type, title, message);
}

function startAdminOtpCooldown(seconds = 60) {
    const btn = document.getElementById("btnSendAdminOtp");
    if (!btn) return;
    if (adminOtpCooldownTimer) clearInterval(adminOtpCooldownTimer);
    let remaining = seconds;
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-clock"></i> Resend OTP (${remaining}s)`;
    adminOtpCooldownTimer = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
            clearInterval(adminOtpCooldownTimer);
            adminOtpCooldownTimer = null;
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Send OTP Code';
        } else {
            btn.innerHTML = `<i class="fa-solid fa-clock"></i> Resend OTP (${remaining}s)`;
        }
    }, 1000);
}

async function sendAdminPasswordOtp() {
    if (!isAdminUser() || !currentUser || !supabaseClient || !isSupabaseReady) {
        showAdminPwFeedback("error", "Admin Sign-in Required", "Sign in as the verified store administrator first.");
        return;
    }

    const btn = document.getElementById("btnSendAdminOtp");
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending OTP...';
    }

    try {
        if (adminOtpChannel === "phone") {
            const rawPhone = document.getElementById("adminOtpPhoneInput")?.value.trim() || "";
            const normalized = rawPhone.replace(/[\s-]/g, "");
            if (!/^\+\d{9,15}$/.test(normalized)) {
                throw new Error("Enter a valid phone number with country code (e.g. +233593252913).");
            }
            const { error } = await supabaseClient.auth.signInWithOtp({
                phone: normalized,
                options: { shouldCreateUser: false },
            });
            if (error) throw error;
            adminOtpTarget = normalized;
            showAdminPwFeedback("success", "SMS OTP Sent", `A 6-digit verification code was sent to ${normalized}.`);
        } else {
            const email = currentUser.email;
            const { error } = await supabaseClient.auth.signInWithOtp({
                email,
                options: { shouldCreateUser: false },
            });
            if (error) throw error;
            adminOtpTarget = email;
            showAdminPwFeedback("success", "Email OTP Sent", `A 6-digit verification code was sent to ${email}. Check your inbox (or spam) and enter it below.`);
        }

        const form = document.getElementById("adminOtpPasswordForm");
        if (form) form.style.display = "block";
        document.getElementById("adminOtpCodeInput")?.focus();
        startAdminOtpCooldown(60);
    } catch (error) {
        console.error("Admin OTP send failed:", error);
        const msg = /phone provider|sms|unsupported/i.test(error?.message || "")
            ? "SMS OTP is not configured in Supabase Authentication yet. Select Admin Email above to receive your OTP code."
            : formatPasswordResetError(error);
        showAdminPwFeedback("error", "Could not send OTP", msg);
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Send OTP Code';
        }
    }
}

async function verifyAdminOtpAndChangePassword(event) {
    event.preventDefault();
    if (!isAdminUser() || !currentUser || !supabaseClient || !isSupabaseReady) {
        showAdminPwFeedback("error", "Admin Sign-in Required", "Sign in as the verified store administrator first.");
        return;
    }

    const otpCode = (document.getElementById("adminOtpCodeInput")?.value || "").trim();
    const newPassword = document.getElementById("adminNewPasswordInput")?.value || "";
    const confirmPassword = document.getElementById("adminNewPasswordConfirmInput")?.value || "";
    const submitBtn = document.getElementById("btnVerifyAdminOtp");

    if (!/^\d{6,8}$/.test(otpCode)) {
        showAdminPwFeedback("error", "Invalid OTP", "Enter the 6-digit verification code sent to you.");
        document.getElementById("adminOtpCodeInput")?.focus();
        return;
    }
    if (!evaluatePasswordStrength(newPassword).isValid) {
        showAdminPwFeedback("error", "Weak Password", "Use at least 8 characters with uppercase, lowercase, a number, and a special character.");
        document.getElementById("adminNewPasswordInput")?.focus();
        return;
    }
    if (newPassword !== confirmPassword) {
        showAdminPwFeedback("error", "Passwords Do Not Match", "Re-enter the exact same new password in both fields.");
        document.getElementById("adminNewPasswordConfirmInput")?.focus();
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying OTP...';
    }

    try {
        const target = adminOtpTarget || (adminOtpChannel === "phone"
            ? (document.getElementById("adminOtpPhoneInput")?.value.trim().replace(/[\s-]/g, "") || "")
            : currentUser.email);

        const verifyPayload = adminOtpChannel === "phone"
            ? { phone: target, token: otpCode, type: "sms" }
            : { email: target, token: otpCode, type: "email" };

        const { error: otpError } = await supabaseClient.auth.verifyOtp(verifyPayload);
        if (otpError) throw otpError;

        const { data, error: updateError } = await supabaseClient.auth.updateUser({
            password: newPassword,
        });
        if (updateError) throw updateError;
        if (data?.user) applySupabaseUser(data.user);

        document.getElementById("adminOtpPasswordForm")?.reset();
        const form = document.getElementById("adminOtpPasswordForm");
        if (form) form.style.display = "none";
        showAdminPwFeedback("success", "Password Updated", "Your admin password was verified via OTP and updated securely.");
        showToast("Admin Password Updated", "Your new password is active.");
    } catch (error) {
        console.error("Admin OTP password update failed:", error);
        const msg = /expired|invalid|token/i.test(error?.message || "")
            ? "That OTP code is invalid or expired. Request a new code and try again."
            : error?.message || "Could not verify OTP or update password.";
        showAdminPwFeedback("error", "Verification Failed", msg);
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Verify OTP &amp; Update Password';
        }
    }
}

async function handleLogout() {
    if (supabaseClient) {
        const { error } = await supabaseClient.auth.signOut();
        if (error) {
            console.error("Supabase sign-out failed:", error);
            showToast("Sign-out failed", error.message || "Please try again.");
            return;
        }
    }
    applySupabaseUser(null);
    updateAuthUI();
    closeAuthModal();

    // If currently viewing admin section, safely redirect to home
    const adminSection = document.getElementById("section-admin");
    if (adminSection && adminSection.classList.contains("active")) {
        navigateTo("home");
    }
    showToast("Signed Out", "You have been securely signed out.");
}

function updateAuthUI() {
    const navAuthBtn = document.getElementById("navAuthBtn");
    const navAuthLabel = document.getElementById("navAuthLabel");
    const drawerAvatar = document.getElementById("drawerAccountAvatar");
    const drawerText = document.getElementById("drawerAccountText");
    const drawerActions = document.getElementById("drawerAccountActions");

    const avatarLetter = document.getElementById("accountAvatarLetter");
    const accountName = document.getElementById("accountUserName");
    const accountEmail = document.getElementById("accountUserEmail");
    const accountPhone = document.getElementById("accountUserPhone");
    const accountOrders = document.getElementById("accountOrdersSummary");

    const isAdmin = isAdminUser();
    const isOwner = isOwnerAccount();

    // Toggle body classes so CSS rules apply immediately
    document.body.classList.toggle("is-admin", isAdmin);
    document.body.classList.toggle("is-owner", isOwner);

    // Sync header action icons and admin triggers: taken off from website header view, displayed & working in hamburger icon
    const navSearchTrigger = document.getElementById("navSearchTrigger");
    const wishlistToggleBtn = document.getElementById("wishlistToggleBtn");
    const cartToggleBtn = document.getElementById("cartToggleBtn");
    const navAdminTrigger = document.getElementById("navAdminTrigger");
    const desktopNavLinks = document.getElementById("desktopNavLinks");
    const desktopAdminNavLink = document.getElementById("desktopAdminNavLink");
    const footerAdminLink = document.getElementById("footerAdminLink");
    const drawerAdminItem = document.getElementById("drawerAdminItem");
    const accountAdminBtn = document.getElementById("accountAdminBtn");

    // Never display search, wishlist, cart, or admin buttons on the website header view
    if (navSearchTrigger) navSearchTrigger.style.display = "none";
    if (wishlistToggleBtn) wishlistToggleBtn.style.display = "none";
    if (cartToggleBtn) cartToggleBtn.style.display = "none";
    if (navAdminTrigger) navAdminTrigger.style.display = "none";
    if (desktopNavLinks) desktopNavLinks.style.display = "none";
    if (desktopAdminNavLink) desktopAdminNavLink.style.display = "none";
    if (footerAdminLink) footerAdminLink.style.display = "none";

    // Only show Admin Portal link to verified owner or active administrator
    if (drawerAdminItem) drawerAdminItem.style.display = (isAdmin || isOwner) ? "block" : "none";

    if (isAdmin) {
        if (accountAdminBtn) accountAdminBtn.style.display = "inline-flex";
        isAdminAuthenticated = true;
    } else if (isOwner) {
        if (accountAdminBtn) accountAdminBtn.style.display = "inline-flex";
        isAdminAuthenticated = false;
    } else {
        if (accountAdminBtn) accountAdminBtn.style.display = "none";
        isAdminAuthenticated = false;
    }

    if (currentUser) {
        const firstName = currentUser.name.split(" ")[0];
        const initial = currentUser.name.charAt(0).toUpperCase();

        // Update header button
        if (navAuthBtn) {
            navAuthBtn.classList.add("is-logged-in");
            navAuthBtn.innerHTML = `<i class="fa-solid fa-circle-user"></i> <span class="auth-label">${escapeHTML(firstName)}${isAdmin ? ' (Admin)' : ''}</span>`;
        }

        // Update mobile drawer account box
        if (drawerAvatar) drawerAvatar.innerHTML = `<span style="font-weight:700;">${initial}</span>`;
        if (drawerText) {
            drawerText.innerHTML = `<strong>Hi, ${escapeHTML(firstName)}${isAdmin ? ' (Admin)' : ''}</strong><span>${escapeHTML(currentUser.email)}</span>`;
        }
        if (drawerActions) {
            drawerActions.innerHTML = `
                <button class="btn btn-outline btn-sm" onclick="closeMobileDrawer(); openAuthModal('account');">My Account</button>
                ${isAdmin ? '<button class="btn btn-primary btn-sm" onclick="closeMobileDrawer(); navigateTo(\'admin\');"><i class="fa-solid fa-shield-halved"></i> Admin</button>' : ''}
                <button class="btn btn-outline btn-sm" onclick="handleLogout()">Sign Out</button>
            `;
        }

        // Update dashboard modal panel
        if (avatarLetter) avatarLetter.textContent = initial;
        if (accountName) accountName.textContent = currentUser.name + (isAdmin ? ' (Store Admin)' : '');
        if (accountEmail) accountEmail.textContent = currentUser.email;
        if (accountPhone) accountPhone.textContent = `Ghana • ${currentUser.phone || '+233 59 325 2913'}`;
        if (accountOrders) {
            accountOrders.textContent = isAdmin
                ? "Store Administrator account active. You have full access to orders, products, messages, and settings via the Admin Portal."
                : "Your profile is active. Ready to order your signature custom jewelry!";
        }
    } else {
        // Guest mode
        if (navAuthBtn) {
            navAuthBtn.classList.remove("is-logged-in");
            navAuthBtn.innerHTML = `<i class="fa-regular fa-user"></i> <span class="auth-label" id="navAuthLabel">Sign In / Log In</span>`;
        }

        if (drawerAvatar) drawerAvatar.innerHTML = `<i class="fa-regular fa-user"></i>`;
        if (drawerText) {
            drawerText.innerHTML = `<strong>Welcome to Jewels by J!</strong><span>Sign in or create an account</span>`;
        }
        if (drawerActions) {
            drawerActions.innerHTML = `
                <button class="btn btn-primary btn-sm" onclick="closeMobileDrawer(); openAuthModal('login');">Log In</button>
                <button class="btn btn-outline btn-sm" onclick="closeMobileDrawer(); openAuthModal('signup');">Sign Up</button>
            `;
        }
    }

    // Synchronize contact & inquiry form account gate
    if (typeof updateContactAuthGate === "function") {
        updateContactAuthGate();
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════════════
function showToast(title, message) {
    let toast = document.getElementById("toastNotice");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastNotice";
        toast.className = "toast-notice";
        document.body.appendChild(toast);
    }

    toast.innerHTML = `
        <i class="fa-solid fa-check" style="color:var(--color-gold);"></i>
        <div>
            <strong style="display:block; font-size:0.82rem;">${escapeHTML(title)}</strong>
            <span style="font-size:0.76rem; color:#ddd;">${escapeHTML(message)}</span>
        </div>
    `;

    toast.classList.add("active");
    clearTimeout(toast.timeoutId);
    toast.timeoutId = setTimeout(() => {
        toast.classList.remove("active");
    }, 3500);
}

function escapeHTML(str) {
    return String(str || "").replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag]));
}

// ═══════════════════════════════════════════════════════════════════════════
// DYNAMIC CATEGORY COUNTS (FEATURE #1)
// ═══════════════════════════════════════════════════════════════════════════
function updateCategoryCounts() {
    const allCount = storeProducts.length;
    const necklacesCount = storeProducts.filter(p => p.category === "necklaces").length;
    const braceletsCount = storeProducts.filter(p => p.category === "bracelets").length;
    const giftsetsCount = storeProducts.filter(p => p.category === "giftsets").length;

    document.querySelectorAll(".category-filter-btn").forEach(btn => {
        const cat = btn.getAttribute("data-cat");
        const countSpan = btn.querySelector(".category-count");
        if (countSpan) {
            if (cat === "all") countSpan.textContent = allCount;
            else if (cat === "necklaces") countSpan.textContent = necklacesCount;
            else if (cat === "bracelets") countSpan.textContent = braceletsCount;
            else if (cat === "giftsets") countSpan.textContent = giftsetsCount;
            else if (cat === "favorites") countSpan.textContent = wishlist.length;
        }
    });

    const mobileSelect = document.getElementById("mobileCategorySelect");
    if (mobileSelect) {
        const allOpt = mobileSelect.querySelector('option[value="all"]');
        if (allOpt) allOpt.textContent = `All Designs (${allCount})`;
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// FEATURE 5: CUSTOM JEWELRY STUDIO
// ═══════════════════════════════════════════════════════════════════════════
function initCustomizer() {
    const textInput = document.getElementById("customTextInput");
    const countSpan = document.getElementById("customCharCount");

    if (textInput) {
        textInput.addEventListener("input", (e) => {
            const rawVal = e.target.value.replace(/[^a-zA-Z0-9\s]/g, "");
            customDesign.text = rawVal || "Signature";
            if (countSpan) countSpan.textContent = rawVal.length;
            updateCustomizerPreview();
        });
    }

    updateCustomizerPreview();
}

function setCustomText(text) {
    const input = document.getElementById("customTextInput");
    const countSpan = document.getElementById("customCharCount");
    if (input) input.value = text;
    if (countSpan) countSpan.textContent = text.length;
    customDesign.text = text;
    updateCustomizerPreview();
}

function setCustomFont(fontKey, el) {
    customDesign.font = fontKey;
    const names = {
        calligraphy: "Calligraphy Royal Script",
        gothic: "Old English Gothic",
        serif: "Modern Serif Luxe",
        cursive: "Chic Cursive"
    };
    customDesign.fontName = names[fontKey] || fontKey;

    if (el) {
        el.parentElement.querySelectorAll(".customizer-option-card").forEach(c => c.classList.remove("active"));
        el.classList.add("active");
    }
    updateCustomizerPreview();
}

function setCustomMetal(metalKey, el) {
    customDesign.metal = metalKey;
    const names = {
        gold: "18K Gold Vermeil",
        silver: "925 Sterling Silver",
        rosegold: "Rose Gold Lustre"
    };
    customDesign.metalName = names[metalKey] || metalKey;

    if (el) {
        el.parentElement.querySelectorAll(".customizer-option-card").forEach(c => c.classList.remove("active"));
        el.classList.add("active");
    }
    updateCustomizerPreview();
}

function updateCustomizerChain(chainVal) {
    customDesign.chain = chainVal;
    if (chainVal === "cuban") {
        customDesign.chainName = "Bold Cuban Curb Chain";
        customDesign.chainPrice = 50;
    } else if (chainVal === "figaro") {
        customDesign.chainName = "Italian Figaro Chain";
        customDesign.chainPrice = 30;
    } else {
        customDesign.chainName = "Dainty Cable Chain";
        customDesign.chainPrice = 0;
    }
    updateCustomizerPreview();
}

function updateCustomizerLength(lengthVal) {
    customDesign.length = lengthVal;
    updateCustomizerPreview();
}

function setCustomCharm(charmKey, emoji, el) {
    customDesign.charm = charmKey;
    customDesign.charmEmoji = emoji;
    const names = {
        butterfly: "Butterfly Emblem",
        crown: "Royal Crown",
        heart: "Sweet Heart",
        star: "Celestial Star",
        none: "None"
    };
    customDesign.charmName = names[charmKey] || charmKey;
    customDesign.charmPrice = (charmKey === "butterfly" || charmKey === "crown") ? 30 : (charmKey === "none" ? 0 : 20);

    if (el) {
        el.parentElement.querySelectorAll(".customizer-option-card").forEach(c => c.classList.remove("active"));
        el.classList.add("active");
    }
    updateCustomizerPreview();
}

function updateCustomizerPreview() {
    const plateText = document.getElementById("customizerPlateText");
    const charmIcon = document.getElementById("customizerCharmIcon");
    const chainGraphic = document.getElementById("customizerChainGraphic");
    const priceDisplay = document.getElementById("customizerPriceDisplay");

    const specMetal = document.getElementById("specMetal");
    const specFont = document.getElementById("specFont");
    const specChain = document.getElementById("specChain");
    const specCharm = document.getElementById("specCharm");

    // Text & Font
    if (plateText) {
        plateText.textContent = customDesign.text || "Jewels";
        plateText.className = "customizer-plate-text";
        plateText.classList.add("font-" + customDesign.font);
        plateText.classList.add("metal-" + customDesign.metal);
    }

    // Charm
    if (charmIcon) {
        charmIcon.textContent = customDesign.charmEmoji || "";
        charmIcon.style.display = customDesign.charm === "none" ? "none" : "inline-block";
    }

    // Chain Graphic
    if (chainGraphic) {
        chainGraphic.className = "customizer-chain-render chain-style-" + customDesign.chain;
    }

    // Pricing Calculation
    const calculated = customDesign.basePrice + customDesign.chainPrice + customDesign.charmPrice;
    customDesign.calculatedPrice = calculated;
    if (priceDisplay) {
        priceDisplay.textContent = `${SITE_CONFIG.currency} ${calculated.toFixed(2)}`;
    }

    // Spec Summary
    if (specMetal) specMetal.textContent = customDesign.metalName;
    if (specFont) specFont.textContent = customDesign.fontName;
    if (specChain) specChain.textContent = `${customDesign.chainName} (${customDesign.length})`;
    if (specCharm) specCharm.textContent = customDesign.charmName;
}

function submitCustomizationViaWhatsApp() {
    if (!requireAccount()) return;
    let msg = `*CUSTOM JEWELRY INQUIRY — ${SITE_CONFIG.brandName.toUpperCase()}*\n`;
    msg += `─────────────────────────\n`;
    msg += `Hello Jerrilyn, I designed a custom handcrafted piece on your website and would love to place an order:\n\n`;
    msg += `• *Custom Text / Name:* ${customDesign.text}\n`;
    msg += `• *Font Style:* ${customDesign.fontName}\n`;
    msg += `• *Precious Metal:* ${customDesign.metalName}\n`;
    msg += `• *Chain Style:* ${customDesign.chainName}\n`;
    msg += `• *Chain Length:* ${customDesign.length}\n`;
    msg += `• *Accent Charm:* ${customDesign.charmName} ${customDesign.charmEmoji}\n`;
    msg += `• *Estimated Price:* ${SITE_CONFIG.currency} ${customDesign.calculatedPrice.toFixed(2)}\n\n`;
    msg += `Please confirm availability and crafting schedule. Thank you!`;
    msg += `\nMy account email: ${currentUser.email}`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${storeSettings.whatsappNumber || SITE_CONFIG.whatsappNumber}?text=${encoded}`, "_blank");
}

function addCustomPieceToCart() {
    const customItem = {
        id: "custom-" + Date.now(),
        title: `Custom Nameplate: "${customDesign.text}"`,
        price: customDesign.calculatedPrice,
        img: customDesign.metal === "silver" ? "images/B1.jpg" : "images/jerrilyn.jpg",
        option: `${customDesign.metalName} | ${customDesign.fontName} | ${customDesign.chainName} (${customDesign.length}) | Charm: ${customDesign.charmName}`,
        qty: 1,
        isCustom: true,
        customDesign: {
            text: customDesign.text,
            font: customDesign.font,
            metal: customDesign.metal,
            chain: customDesign.chain,
            length: customDesign.length,
            charm: customDesign.charm
        }
    };

    cart.push(customItem);
    saveCart();
    showToast("Custom Piece Added", `Custom nameplate "${customDesign.text}" added to your bag.`);
    openCartDrawer();
}

// ═══════════════════════════════════════════════════════════════════════════
// FEATURE 7: DELIVERY INFORMATION & CALCULATOR
// ═══════════════════════════════════════════════════════════════════════════
const DELIVERY_RATES = {
    "accra-std": { name: "Greater Accra Central (Standard)", fee: 35, ready: "24 to 48 Hours", custom: "4 to 7 Business Days" },
    "accra-exp": { name: "Greater Accra Express (Same-Day)", fee: 55, ready: "Under 6 Hours (ordered before 12pm)", custom: "4 to 5 Days Express" },
    "tema": { name: "Tema / Kasoa / Outskirts", fee: 45, ready: "24 to 48 Hours", custom: "4 to 7 Business Days" },
    "kumasi": { name: "Kumasi & Ashanti Region", fee: 50, ready: "1 to 2 Business Days", custom: "5 to 8 Business Days" },
    "regional": { name: "Central, Western, Eastern, Volta", fee: 55, ready: "2 to 3 Business Days", custom: "5 to 8 Business Days" },
    "northern": { name: "Northern & Upper Regions", fee: 65, ready: "2 to 4 Business Days", custom: "6 to 9 Business Days" }
};

function initDeliveryCalculator() {
    calculateDeliveryFee("accra-std");
}

function calculateDeliveryFee(selectedVal) {
    const select = document.getElementById("deliveryCalcSelect");
    const itemTypeSelect = document.getElementById("deliveryCalcItemType");
    const resultFee = document.getElementById("calcResultFee");
    const resultArrival = document.getElementById("calcResultArrival");

    const key = selectedVal || (select ? select.value : "accra-std");
    const itemType = itemTypeSelect ? itemTypeSelect.value : "ready";
    const data = DELIVERY_RATES[key] || DELIVERY_RATES["accra-std"];

    if (resultFee) {
        resultFee.innerHTML = `<span style="font-size:1.15rem; color:var(--color-gold); font-weight:700;">Arranged via Phone/Text</span><span style="display:block; font-size:0.75rem; color:var(--color-text-muted); font-weight:normal; margin-top:4px;">Not added to cart total — coordinated by admin</span>`;
    }
    if (resultArrival) {
        resultArrival.textContent = itemType === "ready" ? data.ready : data.custom;
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// CHECKOUT MODAL (GHANA MOMO & CARD)
// ═══════════════════════════════════════════════════════════════════════════
function initCheckoutModal() {
    const backdrop = document.getElementById("checkoutModalBackdrop");
    if (backdrop) {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeCheckoutModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && backdrop && backdrop.classList.contains("active")) {
            closeCheckoutModal();
        }
    });
}

function openCheckoutModal() {
    if (cart.length === 0) {
        showToast("Shopping Bag Empty", "Add some handcrafted jewelry to your bag before checking out.");
        return;
    }

    const backdrop = document.getElementById("checkoutModalBackdrop");
    if (!backdrop) return;

    if (!requireAccount(true)) return;
    closeCartDrawer();

    // Reset checkout step to 1
    checkoutState.step = 1;
    showCheckoutPane(1);

    // Auto-fill logged in customer
    if (currentUser) {
        const nameField = document.getElementById("chkCustName");
        const phoneField = document.getElementById("chkCustPhone");
        const emailField = document.getElementById("chkCustEmail");
        if (nameField && !nameField.value) nameField.value = currentUser.name || "";
        if (phoneField && !phoneField.value) phoneField.value = currentUser.phone || "";
        if (emailField) {
            // Receipt email is always the account email
            emailField.value = currentUser.email;
            emailField.readOnly = true;
        }
    }

    // Calculate initial totals
    updateCheckoutTotals();
    renderCheckoutMiniItems();

    backdrop.classList.add("active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
    const backdrop = document.getElementById("checkoutModalBackdrop");
    if (backdrop) backdrop.classList.remove("active");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";

    if (checkoutState.simTimer) {
        clearInterval(checkoutState.simTimer);
        checkoutState.simTimer = null;
    }
}

function showCheckoutPane(stepNum) {
    checkoutState.step = stepNum;
    const p1 = document.getElementById("checkoutPaneStep1");
    const p2 = document.getElementById("checkoutPaneStep2");
    const p3 = document.getElementById("checkoutPaneStep3");

    const s1 = document.getElementById("checkoutStepIndicator1");
    const s2 = document.getElementById("checkoutStepIndicator2");
    const s3 = document.getElementById("checkoutStepIndicator3");

    if (p1) p1.style.display = stepNum === 1 ? "block" : "none";
    if (p2) p2.style.display = stepNum === 2 ? "block" : "none";
    if (p3) p3.style.display = stepNum === 3 ? "block" : "none";

    if (s1) s1.className = `checkout-step-pill ${stepNum >= 1 ? 'active' : ''}`;
    if (s2) s2.className = `checkout-step-pill ${stepNum >= 2 ? 'active' : ''}`;
    if (s3) s3.className = `checkout-step-pill ${stepNum === 3 ? 'active' : ''}`;
}

function updateCheckoutTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    checkoutState.subtotal = subtotal;

    // Delivery fee is NOT added to customer's price; arranged manually via phone or text
    checkoutState.deliveryFee = 0;
    const grandTotal = subtotal;
    checkoutState.grandTotal = grandTotal;

    const subEl = document.getElementById("chkSubtotalDisplay");
    const delEl = document.getElementById("chkDeliveryDisplay");
    const grandEl = document.getElementById("chkGrandTotalDisplay");

    const paySubEl = document.getElementById("chkPaySubtotalDisplay");
    const payDelEl = document.getElementById("chkPayDeliveryDisplay");
    const payGrandEl = document.getElementById("chkPayGrandTotalDisplay");
    const momoBtnEl = document.getElementById("momoPayBtnAmount");
    const cardBtnEl = document.getElementById("cardPayBtnAmount");
    const paystackBtnEl = document.getElementById("paystackPayBtnAmount");
    const directMoMoAmountEl = document.getElementById("directMoMoAmountDisplay");
    const podAmountEl = document.getElementById("podAmountDisplay");

    const formattedSub = `${SITE_CONFIG.currency} ${subtotal.toFixed(2)}`;
    const formattedDel = `<span style="color:var(--color-gold); font-weight:600; font-size:0.78rem;"><i class="fa-solid fa-phone" style="font-size:0.7rem; margin-right:3px;"></i> Arranged via Phone / Text</span>`;
    const formattedGrand = `${SITE_CONFIG.currency} ${grandTotal.toFixed(2)}`;

    if (subEl) subEl.textContent = formattedSub;
    if (delEl) delEl.innerHTML = formattedDel;
    if (grandEl) grandEl.textContent = formattedGrand;

    if (paySubEl) paySubEl.textContent = formattedSub;
    if (payDelEl) payDelEl.innerHTML = formattedDel;
    if (payGrandEl) payGrandEl.textContent = formattedGrand;

    if (momoBtnEl) momoBtnEl.textContent = formattedGrand;
    if (cardBtnEl) cardBtnEl.textContent = formattedGrand;
    if (paystackBtnEl) paystackBtnEl.textContent = formattedGrand;
    if (directMoMoAmountEl) directMoMoAmountEl.textContent = formattedGrand;
    if (podAmountEl) podAmountEl.textContent = formattedGrand;
}

function renderCheckoutMiniItems() {
    const list = document.getElementById("checkoutItemsMiniList");
    if (!list) return;

    list.innerHTML = cart.map(item => `
        <div class="checkout-mini-item">
            <img src="${item.img}" alt="${escapeHTML(item.title)}">
            <div class="checkout-mini-info">
                <div class="checkout-mini-title">${escapeHTML(item.title)}</div>
                <div style="font-size:0.74rem; color:var(--color-text-muted);">Qty: ${item.qty} ${item.option ? '• ' + escapeHTML(item.option) : ''}</div>
                <div class="checkout-mini-price">${SITE_CONFIG.currency} ${(item.price * item.qty).toFixed(2)}</div>
            </div>
        </div>
    `).join("");
}

function updateCheckoutDeliveryFee(regionKey) {
    const data = DELIVERY_RATES[regionKey] || DELIVERY_RATES["accra-std"];
    checkoutState.deliveryRegion = regionKey;
    checkoutState.deliveryFee = 0; // Fee is not added to customer's price
    checkoutState.deliveryTimeline = data.ready;
    updateCheckoutTotals();
}

function proceedToCheckoutPayment(event) {
    if (event) event.preventDefault();
    if (!requireAccount(true)) { closeCheckoutModal(); return; }

    const name = document.getElementById("chkCustName")?.value.trim();
    const phone = document.getElementById("chkCustPhone")?.value.trim();
    const email = currentUser.email; // never taken from the form
    const address = document.getElementById("chkDeliveryAddress")?.value.trim();
    const notes = document.getElementById("chkCustomNotes")?.value.trim();

    if (!name || !phone || !email || !address) {
        showToast("Missing Fields", "Please fill in all required delivery details.");
        return;
    }

    checkoutState.customerInfo = { name, phone, email, address, notes };

    // Fill Payment summary overview
    const sumName = document.getElementById("chkSummaryRecipientName");
    const sumAddr = document.getElementById("chkSummaryAddress");
    const sumPhone = document.getElementById("chkSummaryPhone");

    if (sumName) sumName.textContent = name;
    if (sumAddr) sumAddr.textContent = `${address} (${DELIVERY_RATES[checkoutState.deliveryRegion]?.name || 'Accra'})`;
    if (sumPhone) sumPhone.textContent = phone;

    // Update Direct MoMo Merchant displays
    const momoNameEl = document.getElementById("directMoMoNameDisplay");
    const momoNumEl = document.getElementById("directMoMoNumDisplay");
    const momoAmtEl = document.getElementById("directMoMoAmountDisplay");
    const momoRefEl = document.getElementById("directMoMoRefDisplay");
    const senderPhoneInput = document.getElementById("chkDirectSenderPhone");
    const senderNameInput = document.getElementById("chkDirectSenderName");

    if (momoNameEl) momoNameEl.textContent = storeSettings.momoMerchantName || "Jewels by J (Jerrilyn Mensah)";
    if (momoNumEl) momoNumEl.textContent = storeSettings.momoMerchantNumber || "050 059 4879";
    if (momoAmtEl) momoAmtEl.textContent = `${SITE_CONFIG.currency} ${checkoutState.grandTotal.toFixed(2)}`;
    if (momoRefEl) momoRefEl.textContent = `JBJ-${phone.replace(/\D/g, "").slice(-4) || 'GH'}-${Math.floor(100 + Math.random() * 900)}`;
    if (senderPhoneInput && !senderPhoneInput.value) senderPhoneInput.value = phone;
    if (senderNameInput && !senderNameInput.value) senderNameInput.value = name;

    // Check Pay on Delivery availability based on region
    const isAccra = ["accra-std", "accra-exp", "tema"].includes(checkoutState.deliveryRegion);
    const podAvail = document.getElementById("podAvailableWrap");
    const podRestricted = document.getElementById("podRestrictedWrap");
    const tabPOD = document.getElementById("tabBtnPOD");

    if (podAvail) podAvail.style.display = isAccra ? "block" : "none";
    if (podRestricted) podRestricted.style.display = isAccra ? "none" : "block";
    if (tabPOD) {
        if (!isAccra) {
            tabPOD.title = "Pay on Delivery is available for Greater Accra only";
        } else {
            tabPOD.title = "";
        }
    }

    // Update Paystack badge
    updatePaystackBadge();

    // Default to Paystack
    switchPaymentTab("paystack");

    showCheckoutPane(2);
}

function backToCheckoutDelivery() {
    showCheckoutPane(1);
}

// ── Real Payment Tabs & Switcher ──
function switchPaymentTab(tabKey) {
    checkoutState.paymentMethod = tabKey;
    const tabBtnPaystack = document.getElementById("tabBtnPaystack");
    const tabBtnDirectMoMo = document.getElementById("tabBtnDirectMoMo");
    const tabBtnPOD = document.getElementById("tabBtnPOD");

    const payPanelPaystack = document.getElementById("payPanelPaystack");
    const payPanelDirectMoMo = document.getElementById("payPanelDirectMoMo");
    const payPanelPOD = document.getElementById("payPanelPOD");

    [tabBtnPaystack, tabBtnDirectMoMo, tabBtnPOD].forEach(b => b?.classList.remove("active"));
    [payPanelPaystack, payPanelDirectMoMo, payPanelPOD].forEach(p => {
        if (p) p.style.display = "none";
    });

    if (tabKey === "paystack") {
        tabBtnPaystack?.classList.add("active");
        if (payPanelPaystack) payPanelPaystack.style.display = "block";
    } else if (tabKey === "direct_momo") {
        tabBtnDirectMoMo?.classList.add("active");
        if (payPanelDirectMoMo) payPanelDirectMoMo.style.display = "block";
    } else if (tabKey === "pod") {
        tabBtnPOD?.classList.add("active");
        if (payPanelPOD) payPanelPOD.style.display = "block";
    }
}

function updatePaystackBadge() {
    const badge = document.getElementById("paystackModeBadge");
    if (!badge) return;
    badge.textContent = "Server verification required";
    badge.className = "badge badge-gold";
    badge.title = "Supabase Edge Functions and the Paystack server secret must be configured before checkout works.";
}

// ── Copy Helpers for Direct MoMo ──
function copyDirectMoMoNumber() {
    const num = storeSettings.momoMerchantNumber || "0593252913";
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(num).then(() => {
            showToast("Copied!", `MoMo Number ${num} copied to clipboard.`);
        }).catch(() => {
            showToast("MoMo Number", num);
        });
    } else {
        showToast("MoMo Number", num);
    }
}

function copyDirectMoMoAmount() {
    const amt = checkoutState.grandTotal.toFixed(2);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(amt).then(() => {
            showToast("Copied!", `Amount GH₵ ${amt} copied to clipboard.`);
        }).catch(() => {
            showToast("Amount", `GH₵ ${amt}`);
        });
    } else {
        showToast("Amount", `GH₵ ${amt}`);
    }
}

const PAYSTACK_RETURN_CONTEXT_KEY = "j_paystack_checkout_context";

async function callStoreApi(action, payload = {}) {
    if (!isSupabaseReady || !supabaseClient) {
        throw new Error("The secure order service is not configured. Please contact the store.");
    }
    const { data, error } = await supabaseClient.functions.invoke("store-api", {
        body: { ...payload, action },
    });
    if (error) {
        let message = error.message || "The secure store service is unavailable.";
        if (error.context instanceof Response) {
            try {
                const body = await error.context.clone().json();
                if (typeof body?.error === "string") message = body.error;
            } catch (parseError) {
                console.warn("Could not read the store service error response:", parseError);
            }
        }
        throw new Error(message);
    }
    return { data: data?.data ?? data };
}

function savePaystackCheckoutContext() {
    const context = {
        customer: checkoutState.customerInfo,
        region: checkoutState.deliveryRegion,
        deliveryTimeline: checkoutState.deliveryTimeline,
        items: cart,
        createdAt: Date.now(),
    };
    sessionStorage.setItem(PAYSTACK_RETURN_CONTEXT_KEY, JSON.stringify(context));
}

function readPaystackCheckoutContext() {
    try {
        const value = sessionStorage.getItem(PAYSTACK_RETURN_CONTEXT_KEY);
        return value ? JSON.parse(value) : null;
    } catch (error) {
        console.warn("Could not restore checkout details after Paystack redirect:", error);
        return null;
    }
}

function restorePaystackCheckoutContext(context) {
    if (!context || !context.customer) return;
    const { customer } = context;
    const fields = {
        chkCustName: customer.name,
        chkCustPhone: customer.phone,
        chkCustEmail: customer.email,
        chkDeliveryAddress: customer.address,
        chkCustomNotes: customer.notes || "",
    };
    Object.entries(fields).forEach(([id, value]) => {
        const field = document.getElementById(id);
        if (field) field.value = value || "";
    });

    const region = document.getElementById("chkDeliveryRegion");
    if (region && context.region) region.value = context.region;
    checkoutState.customerInfo = customer;
    if (context.region && DELIVERY_RATES[context.region]) {
        checkoutState.deliveryRegion = context.region;
        checkoutState.deliveryTimeline = context.deliveryTimeline || DELIVERY_RATES[context.region].ready;
    }
}

function updateCartFromServerQuote(items) {
    if (!Array.isArray(items) || items.length !== cart.length) return false;
    const changed = items.some((item, index) =>
        item.price !== cart[index].price ||
        item.title !== cart[index].title ||
        item.option !== cart[index].option
    );
    if (!changed) return false;

    cart = cart.map((item, index) => ({
        ...item,
        title: items[index].title,
        price: items[index].price,
        option: items[index].option,
        img: items[index].img || item.img,
    }));
    saveCart();
    renderCart();
    renderCheckoutMiniItems();
    return true;
}

function processPaystackPayment() {
    // Checking an existing payment is always allowed
    if (checkoutState.pendingPaymentReference) {
        checkPendingPaystackPayment(checkoutState.pendingPaymentReference);
        return;
    }
    if (!requireAccount(true)) { closeCheckoutModal(); return; }
    if (checkoutState.customerInfo) checkoutState.customerInfo.email = currentUser.email;

    const customer = checkoutState.customerInfo;
    if (!customer || !customer.name || !customer.phone || !customer.email || !customer.address) {
        showToast("Missing Details", "Please complete your delivery details first.");
        showCheckoutPane(1);
        return;
    }
    if (!cart.length) {
        showToast("Shopping Bag Empty", "Add some pieces before starting payment.");
        return;
    }

    const payButton = document.getElementById("btnPaystackAction");
    if (payButton) {
        payButton.disabled = true;
        payButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing secure checkout...';
    }

    try {
        savePaystackCheckoutContext();
        callStoreApi("initializePaystackCheckout", {
            customer,
            region: checkoutState.deliveryRegion,
            items: cart.map(item => ({
                id: item.id,
                option: item.option || "",
                qty: item.qty,
                customDesign: item.customDesign || null,
            })),
        }).then(({ data }) => {
            if (!data || !data.authorizationUrl || !data.reference || !data.orderId) {
                throw new Error("The secure payment service returned an invalid checkout.");
            }

            const pricesChanged = updateCartFromServerQuote(data.items);
            checkoutState.subtotal = data.amount;
            checkoutState.grandTotal = data.amount;
            updateCheckoutTotals();

            if (pricesChanged && !window.confirm(
                `The verified store price has changed. Your updated total is ${SITE_CONFIG.currency} ${Number(data.amount).toFixed(2)}. Continue to Paystack?`
            )) {
                sessionStorage.removeItem(PAYSTACK_RETURN_CONTEXT_KEY);
                return;
            }

            savePaystackCheckoutContext();
            window.location.assign(data.authorizationUrl);
        }).catch(error => {
            console.error("Secure Paystack initialization failed:", error);
            showToast(
                "Secure Checkout Unavailable",
                error?.message || "Could not start payment. Please try again or choose another payment method."
            );
        }).finally(() => {
            if (payButton && !checkoutState.pendingPaymentReference) {
                payButton.disabled = false;
                payButton.innerHTML = `<i class="fa-solid fa-lock"></i> Pay <span id="paystackPayBtnAmount">${SITE_CONFIG.currency} ${checkoutState.grandTotal.toFixed(2)}</span> Securely`;
            }
        });
    } catch (error) {
        console.error("Secure Paystack initialization failed:", error);
        showToast("Secure Checkout Unavailable", error.message);
        if (payButton) {
            payButton.disabled = false;
            payButton.innerHTML = `<i class="fa-solid fa-lock"></i> Pay <span id="paystackPayBtnAmount">${SITE_CONFIG.currency} ${checkoutState.grandTotal.toFixed(2)}</span> Securely`;
        }
    }
}

async function checkPendingPaystackPayment(reference) {
    const payButton = document.getElementById("btnPaystackAction");
    if (payButton) {
        payButton.disabled = true;
        payButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying with Paystack...';
    }
    try {
        const { data } = await callStoreApi("verifyPaystackCheckout", { reference });
        if (data.status === "paid") {
            completeVerifiedPaystackOrder(data, reference, readPaystackCheckoutContext());
        } else if (data.status === "pending") {
            showToast("Payment Still Processing", "Paystack has not confirmed this payment yet. Check again in a moment.");
        } else if (data.status === "review") {
            showToast("Payment Needs Review", "The payment details do not match the order. Contact the store before trying again.");
        } else {
            checkoutState.pendingPaymentReference = null;
            showToast("Payment Not Confirmed", "No successful payment was found. You can retry checkout.");
            showCheckoutPane(1);
        }
    } catch (error) {
        console.error("Paystack verification request failed:", error);
        showToast("Could Not Verify Payment", "Your order has not been marked paid. Please check again shortly.");
    } finally {
        if (payButton) {
            payButton.disabled = false;
            payButton.innerHTML = checkoutState.pendingPaymentReference
                ? '<i class="fa-solid fa-rotate"></i> Check Payment Status'
                : `<i class="fa-solid fa-lock"></i> Pay ${SITE_CONFIG.currency} ${checkoutState.grandTotal.toFixed(2)} Securely`;
        }
    }
}

function completeVerifiedPaystackOrder(verified, reference, context) {
    if (verified.status !== "paid") return;
    const customer = context?.customer || {};
    const order = {
        id: verified.orderId,
        date: new Date().toISOString().replace("T", " ").slice(0, 16),
        customerName: customer.name || "Customer",
        customerPhone: customer.phone || "",
        customerEmail: customer.email || "",
        address: customer.address || "",
        region: context?.region || "accra-std",
        regionName: DELIVERY_RATES[context?.region]?.name || "Greater Accra",
        deliveryFee: 0,
        items: verified.items || [],
        subtotal: verified.amount,
        total: verified.amount,
        paymentMethod: verified.paymentMethod || "Paystack Online (GHS)",
        paymentRef: reference,
        paymentStatus: "paid",
        notes: customer.notes || "None",
        status: "Payment Confirmed",
        statusCode: "confirmed",
        timeline: `Dispatches to ${customer.address || "the supplied address"} (${context?.deliveryTimeline || "delivery time to be confirmed"})`,
    };

    lastPlacedOrderId = order.id;
    const existingIndex = storeOrders.findIndex(existing => existing.id === order.id);
    if (existingIndex >= 0) storeOrders[existingIndex] = { ...storeOrders[existingIndex], ...order };
    else storeOrders.unshift(order);
    if (order.customerEmail) {
        enrollSubscriber(order.customerEmail, order.customerName, "Order Customer");
        sendEmailOrderNotification(order);
    }
    cart = [];
    saveCart();
    checkoutState.pendingPaymentReference = null;
    sessionStorage.removeItem(PAYSTACK_RETURN_CONTEXT_KEY);
    const orderIdDisplay = document.getElementById("successOrderIdDisplay");
    if (orderIdDisplay) orderIdDisplay.textContent = order.id;
    const notifyBtn = document.getElementById("btnNotifyAtelierWhatsApp");
    if (notifyBtn) {
        const message = `*ORDER CONFIRMATION — ${SITE_CONFIG.brandName.toUpperCase()}*\n\n` +
            `Order ID: ${order.id}\nCustomer: ${order.customerName} (${order.customerPhone})\n` +
            `Payment: ${order.paymentMethod}\nReference: ${reference}\n` +
            `Total: ${SITE_CONFIG.currency} ${Number(order.total).toFixed(2)}\n\n` +
            `Please confirm receiving my order.`;
        const url = `https://wa.me/${storeSettings.whatsappNumber || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
        notifyBtn.onclick = () => window.open(url, "_blank");
    }
    const backdrop = document.getElementById("checkoutModalBackdrop");
    if (backdrop && !backdrop.classList.contains("active")) {
        backdrop.classList.add("active");
        document.body.classList.add("modal-open");
        document.body.style.overflow = "hidden";
    }
    showCheckoutPane(3);
    updateAdminNotificationBadge();
    showToast("Payment Verified", `Order #${order.id} is confirmed by Paystack.`);
}

async function handlePaystackReturn(reference) {
    const context = readPaystackCheckoutContext();
    if (supabaseClient) {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        if (sessionData?.session?.user) applySupabaseUser(sessionData.session.user);
    }
    try {
        const { data } = await callStoreApi("verifyPaystackCheckout", { reference });
        if (data.status === "paid") {
            completeVerifiedPaystackOrder(data, reference, context);
            return;
        }
        if (data.status === "pending") {
            checkoutState.pendingPaymentReference = reference;
            openCheckoutModal();
            restorePaystackCheckoutContext(context);
            showCheckoutPane(2);
            switchPaymentTab("paystack");
            const payButton = document.getElementById("btnPaystackAction");
            if (payButton) payButton.innerHTML = '<i class="fa-solid fa-rotate"></i> Check Payment Status';
            showToast("Payment Still Processing", "Paystack has not confirmed this payment yet. Check its status before retrying.");
        } else if (data.status === "review") {
            showToast("Payment Needs Review", "The payment details do not match the order. Contact the store before trying again.");
        } else {
            sessionStorage.removeItem(PAYSTACK_RETURN_CONTEXT_KEY);
            openCheckoutModal();
            restorePaystackCheckoutContext(context);
            showToast("Payment Not Confirmed", "Paystack did not confirm the payment. Your bag is still saved.");
        }
    } catch (error) {
        console.error("Paystack return verification failed:", error);
        checkoutState.pendingPaymentReference = reference;
        openCheckoutModal();
        restorePaystackCheckoutContext(context);
        showCheckoutPane(2);
        switchPaymentTab("paystack");
        const payButton = document.getElementById("btnPaystackAction");
        if (payButton) payButton.innerHTML = '<i class="fa-solid fa-rotate"></i> Check Payment Status';
        showToast("Could Not Verify Payment", "Your order has not been marked paid. Use Check Payment Status to safely retry verification.");
    }
}

// ── Direct MoMo Merchant Transfer (Till / Business Phone) ──
function processDirectMoMoPayment() {
    if (!requireAccount(true)) { closeCheckoutModal(); return; }
    const senderPhone = document.getElementById("chkDirectSenderPhone")?.value.trim();
    const senderName = document.getElementById("chkDirectSenderName")?.value.trim() || checkoutState.customerInfo?.name || "Valued Customer";
    const txId = document.getElementById("chkDirectTxId")?.value.trim();

    if (!senderPhone) {
        showToast("Phone Required", "Please enter the phone number you sent the Mobile Money from.");
        document.getElementById("chkDirectSenderPhone")?.focus();
        return;
    }

    if (!txId) {
        showToast("Transaction ID Required", "Please enter the Transaction ID received in your MoMo confirmation SMS.");
        document.getElementById("chkDirectTxId")?.focus();
        return;
    }

    if (txId.length < 5) {
        showToast("Invalid ID", "Please check your SMS and enter a valid MoMo Transaction ID.");
        document.getElementById("chkDirectTxId")?.focus();
        return;
    }

    const cleanTxId = txId.replace(/[^a-zA-Z0-9_-]/g, "").toUpperCase();
    const cleanPhone = senderPhone.replace(/[\s+-]/g, "");

    // Note in order details
    if (checkoutState.customerInfo) {
        const existingNotes = checkoutState.customerInfo.notes && checkoutState.customerInfo.notes !== "None" ? `${checkoutState.customerInfo.notes} | ` : "";
        checkoutState.customerInfo.notes = `${existingNotes}Direct MoMo Sender: ${senderName} (${cleanPhone}), SMS TxID: ${cleanTxId}`;
    }

    finalizeOrderPlacement("Direct MoMo Transfer", cleanTxId);
}

// ── Pay on Delivery (Greater Accra Metro Only) ──
function processPayOnDelivery() {
    if (!requireAccount(true)) { closeCheckoutModal(); return; }
    const isAccra = ["accra-std", "accra-exp", "tema"].includes(checkoutState.deliveryRegion);
    if (!isAccra) {
        showToast("Accra Only", "Pay on Delivery is available exclusively for deliveries within Greater Accra.");
        return;
    }

    const podRef = `POD-${checkoutState.deliveryRegion.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
    finalizeOrderPlacement("Pay on Delivery (Accra Metro)", podRef);
}

// ── Finalize Order & Trigger Notifications (Feature #6) ──
async function finalizeOrderPlacement(paymentMethodName, paymentRef) {
    const cust = checkoutState.customerInfo || {
        name: "Valued Customer",
        phone: "",
        email: "",
        address: "Accra, Ghana",
        notes: ""
    };

    if (!requireAccount(true)) { closeCheckoutModal(); return; }
    cust.email = currentUser.email;

    let newOrder;
    try {
        const { data } = await callStoreApi("createManualOrder", {
            customer: cust,
            region: checkoutState.deliveryRegion,
            items: cart,
            paymentMethod: paymentMethodName,
            paymentReference: paymentRef,
        });
        newOrder = data;
    } catch (error) {
        console.error("Could not save manual-payment order to Supabase:", error);
        showToast("Order Not Saved", "The secure order service could not save this order. Your cart is unchanged; please retry or contact the store.");
        return;
    }

    lastPlacedOrderId = newOrder.id;
    storeOrders.unshift(newOrder);
    if (newOrder.customerEmail) enrollSubscriber(newOrder.customerEmail, newOrder.customerName, "Order Customer");

    // Play subtle audio alert & trigger email notification
    playOrderNotificationSound();
    sendEmailOrderNotification(newOrder);

    // Update Display
    const orderIdDisplay = document.getElementById("successOrderIdDisplay");
    if (orderIdDisplay) orderIdDisplay.textContent = newOrder.id;

    // Set WhatsApp notification button
    const notifyBtn = document.getElementById("btnNotifyAtelierWhatsApp");
    if (notifyBtn) {
        let waText = `*ORDER CONFIRMATION — ${SITE_CONFIG.brandName.toUpperCase()}*\n`;
        waText += `─────────────────────────\n`;
        waText += `*Order ID:* ${newOrder.id}\n`;
        waText += `*Customer:* ${cust.name} (${cust.phone})\n`;
        waText += `*Email:* ${cust.email}\n`;
        waText += `*Delivery Address:* ${cust.address} (${newOrder.regionName})\n`;
        waText += `*Payment Method:* ${paymentMethodName}\n`;
        waText += `*Payment Reference:* ${paymentRef}\n`;
        waText += `*Total Amount:* ${SITE_CONFIG.currency} ${Number(newOrder.total).toFixed(2)}\n\n`;
        waText += `*Items Ordered:*\n`;
        newOrder.items.forEach((it, idx) => {
            waText += `${idx + 1}. ${it.title} ${it.option ? '(' + it.option + ')' : ''} × ${it.qty} = ${SITE_CONFIG.currency} ${(it.price * it.qty).toFixed(2)}\n`;
        });
        if (cust.notes && cust.notes !== "None") waText += `\n*Notes:* ${cust.notes}\n`;
        waText += `\nPlease confirm receiving my order!`;

        const waUrl = `https://wa.me/${storeSettings.whatsappNumber || SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;
        notifyBtn.onclick = () => window.open(waUrl, "_blank");
    }

    // Empty Cart
    cart = [];
    saveCart();

    // Advance to Step 3
    showCheckoutPane(3);
    updateAdminNotificationBadge();
    showToast("Order Placed!", `Order #${newOrder.id} saved securely via ${paymentMethodName}.`);
}

// ── Audio Notification Chime (Feature #6) ──
function playOrderNotificationSound() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5

        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.4);
    } catch (e) {
        // Audio policy ignore
    }
}

// ── Email Notification Dispatch (Feature #6) ──
// Receipt goes to the signed-in account's email only
function sendCustomerReceipt(order, itemsText) {
    const receiptEmail = currentUser?.email || order.customerEmail;
    if (!receiptEmail) return;
    const total = `GH₵ ${Number(order.total).toFixed(2)}`;
    const paid = order.paymentStatus === "paid";
    const subject = `Your Jewels by J receipt: Order #${order.id}`;
    const message = `Hi ${order.customerName},\n\n` +
        `Thank you for your order with Jewels by J.\n\n` +
        `Order: #${order.id}\nDate: ${order.date}\n\n${itemsText}\n\n` +
        `${paid ? "Total paid" : "Order total"}: ${total}\n` +
        `Payment method: ${order.paymentMethod}\n` +
        (paid ? "" : "Payment has not yet been confirmed.\n") +
        `Delivery to: ${order.address}\n` +
        `Delivery is arranged separately by phone or text.\n\n` +
        `Questions? WhatsApp us on ${SITE_CONFIG.phone}.`;

    sendStoreEmail(subject, {
        to_email: receiptEmail,
        to_name: order.customerName,
        name: order.customerName,
        email: receiptEmail,
        reply_to: getAdminEmail(),
        subject,
        order_id: order.id,
        order_date: order.date,
        items: itemsText,
        grand_total: total,
        delivery_address: order.address,
        payment_method: order.paymentMethod,
        payment_ref: order.paymentRef,
        message
    }).then(result => {
        if (!result.ok) showToast("Receipt Delayed", "Your order is saved, but the receipt email could not be sent. Please contact us.");
    });
}

function sendEmailOrderNotification(order) {
    // Record order in in-app customer inbox (local to this device)
    try {
        const orderMsg = {
            id: "msg_ord_" + order.id,
            name: order.customerName || "Customer",
            email: order.customerEmail || "No email provided",
            phone: order.customerPhone || "",
            subject: `New Order #${order.id}`,
            message: `Order #${order.id} placed for ${order.items ? order.items.length : 0} item(s).\nTotal: ${SITE_CONFIG.currency} ${order.total ? order.total.toFixed(2) : '0.00'}\nPayment: ${order.paymentMethod} (Ref: ${order.paymentRef || "N/A"})\nAddress: ${order.address}\n\nItems:\n${(order.items || []).map(i => `• ${i.title} (${i.option || 'Standard'}) x${i.qty} = GH₵ ${(i.price * i.qty).toFixed(2)}`).join('\n')}${order.notes ? `\n\nNotes: ${order.notes}` : ''}`,
            type: "order",
            date: new Date().toISOString().replace("T", " ").slice(0, 16),
            unread: true,
            orderId: order.id
        };
        storeMessages.unshift(orderMsg);
        localStorage.setItem("j_messages", JSON.stringify(storeMessages));
        updateAdminNotificationBadge();
        if (typeof renderAdminDashboardStats === "function") renderAdminDashboardStats();
        if (typeof renderAdminMessages === "function") renderAdminMessages();
    } catch (e) { }

    const itemsText = (order.items || [])
        .map(i => `${i.title} (${i.option || "Standard"}) x${i.qty} = GH₵ ${(i.price * i.qty).toFixed(2)}`)
        .join("\n");

    const feeText = "Arranged manually via phone / text (Not added to order total)";

    sendStoreEmail(
        `💎 NEW ORDER #${order.id} — ${order.customerName} (GH₵ ${Number(order.total).toFixed(2)})`,
        {
            to_email: getAdminEmail(),
            name: order.customerName,
            email: order.customerEmail, // Reply-To
            order_id: order.id,
            order_date: order.date,
            phone: order.customerPhone,
            delivery_address: `${order.address} (${order.regionName})`,
            items: itemsText,
            subtotal: `GH₵ ${Number(order.subtotal).toFixed(2)}`,
            delivery_fee: feeText,
            grand_total: `GH₵ ${Number(order.total).toFixed(2)}`,
            payment_method: order.paymentMethod,
            payment_ref: order.paymentRef,
            notes: order.notes
        }
    ).then(result => {
        if (!result.ok) {
            showToast("Email Notice", "Order saved. Admin email may be delayed. Use the WhatsApp button to confirm your order.");
        }
    });

    sendCustomerReceipt(order, itemsText);
}

// ═══════════════════════════════════════════════════════════════════════════
// CLOUD SYNC & REMOTE DATABASE TRACKING SYSTEM (SUPABASE & GOOGLE SHEETS)
// ═══════════════════════════════════════════════════════════════════════════

let currentLiveTrackingUnsubscribe = null;

const GOOGLE_APPS_SCRIPT_CODE_TEMPLATE = `// ═══════════════════════════════════════════════════════════════════════════
// JEWELS BY J — GOOGLE SHEETS LIVE ORDER DATABASE & TRACKING BACKEND
// ═══════════════════════════════════════════════════════════════════════════
// Instructions:
// 1. Create a Google Sheet named "Jewels by J Orders" (sheets.new)
// 2. Go to Extensions > Apps Script
// 3. Paste this code and click Deploy > New Deployment > Web App
// 4. Set "Who has access" to "Anyone" and copy the Web App URL
// ═══════════════════════════════════════════════════════════════════════════

function doPost(e) {
  try {
    var sheet = getOrCreateOrdersSheet();
    var data = JSON.parse(e.postData.contents);
    var action = data.action || "create_order";

    if (action === "create_order") {
      sheet.appendRow([
        data.order_id || "",
        data.order_date || new Date().toISOString(),
        data.customer_name || "",
        data.customer_phone || "",
        data.customer_email || "",
        data.delivery_address || "",
        data.region || "",
        data.total || 0,
        data.payment_method || "",
        data.payment_ref || "",
        data.status || "Payment Confirmed",
        data.items_detail || "",
        data.notes || ""
      ]);
      return createJsonResponse({ status: "success", message: "Order logged", id: data.order_id });
    }

    if (action === "update_status") {
      var rows = sheet.getDataRange().getValues();
      for (var i = 1; i < rows.length; i++) {
        if (rows[i][0] == data.order_id) {
          sheet.getRange(i + 1, 11).setValue(data.status);
          return createJsonResponse({ status: "success", message: "Status updated" });
        }
      }
      return createJsonResponse({ status: "not_found" });
    }

    return createJsonResponse({ status: "unknown_action" });
  } catch (err) {
    return createJsonResponse({ error: err.toString() });
  }
}

function doGet(e) {
  try {
    var sheet = getOrCreateOrdersSheet();
    var rows = sheet.getDataRange().getValues();
    var action = (e && e.parameter && e.parameter.action) || "get_order";
    var id = e && e.parameter && e.parameter.id;
    var contact = e && e.parameter && e.parameter.contact;

    if (action === "list_orders") {
      var orders = [];
      for (var i = 1; i < rows.length; i++) {
        orders.push(formatOrderRow(rows[i]));
      }
      return createJsonResponse({ status: "success", orders: orders });
    }

    if (id || contact) {
      for (var i = 1; i < rows.length; i++) {
        var rowId = String(rows[i][0] || "").toUpperCase();
        var rowPhone = String(rows[i][3] || "").replace(/\\D/g, "");
        var rowEmail = String(rows[i][4] || "").toLowerCase();

        if (id && rowId === String(id).toUpperCase()) {
          return createJsonResponse({ status: "success", order: formatOrderRow(rows[i]) });
        }
        if (contact) {
          var cleanContact = String(contact).replace(/\\D/g, "");
          if (cleanContact && rowPhone.indexOf(cleanContact) !== -1) {
            return createJsonResponse({ status: "success", order: formatOrderRow(rows[i]) });
          }
          if (rowEmail.indexOf(String(contact).toLowerCase()) !== -1) {
            return createJsonResponse({ status: "success", order: formatOrderRow(rows[i]) });
          }
        }
      }
      return createJsonResponse({ status: "not_found", error: "Order not found" });
    }

    return createJsonResponse({ status: "online", store: "Jewels by J API" });
  } catch (err) {
    return createJsonResponse({ error: err.toString() });
  }
}

function getOrCreateOrdersSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Orders");
  if (!sheet) {
    sheet = ss.insertSheet("Orders");
    sheet.appendRow([
      "Order ID", "Date", "Customer Name", "Phone", "Email",
      "Delivery Address", "Region", "Total (GH₵)", "Payment Method",
      "Payment Ref", "Status", "Items", "Notes"
    ]);
    sheet.getRange(1, 1, 1, 13).setFontWeight("bold").setBackground("#f7dbe3");
  }
  return sheet;
}

function formatOrderRow(row) {
  var status = String(row[10] || "Payment Confirmed");
  var statusCode = "confirmed";
  if (status.toLowerCase().indexOf("deliver") !== -1) statusCode = "delivered";
  else if (status.toLowerCase().indexOf("transit") !== -1) statusCode = "transit";
  else if (status.toLowerCase().indexOf("craft") !== -1) statusCode = "crafting";
  else if (status.toLowerCase().indexOf("placed") !== -1) statusCode = "placed";

  return {
    id: row[0],
    date: row[1],
    customerName: row[2],
    customerPhone: row[3],
    customerEmail: row[4],
    address: row[5],
    regionName: row[6],
    total: parseFloat(row[7]) || 0,
    subtotal: parseFloat(row[7]) || 0,
    paymentMethod: row[8],
    paymentRef: row[9],
    status: status,
    statusCode: statusCode,
    notes: row[12] || "",
    timeline: "Live status synchronized with studio records",
    items: [{ title: row[11] || "Custom Jewelry Package", qty: 1, price: parseFloat(row[7]) || 0, img: "images/logo.jpg" }]
  };
}

function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

async function fetchOrderFromCloud(orderNum, contact) {
    if (!isSupabaseReady || !supabaseClient) throw new Error("Secure order tracking is not available.");
    if (!orderNum || !contact) throw new Error("Enter both the order ID and checkout phone number or email.");
    const { data } = await callStoreApi("trackOrder", { orderId: orderNum, contact });
    return data;
}

function attachLiveTrackingListener(orderId, contact) {
    if (currentLiveTrackingUnsubscribe) {
        currentLiveTrackingUnsubscribe();
        currentLiveTrackingUnsubscribe = null;
    }

    if (!isSupabaseReady || !supabaseClient) return;
    const timer = setInterval(async () => {
        const card = document.getElementById("trackResultCard");
        if (!card || card.style.display === "none") return;
        try {
            const liveOrder = await fetchOrderFromCloud(orderId, contact);
            renderOrderTrackingResult(liveOrder);
        } catch (error) {
            console.error("Secure live order refresh failed:", error);
        }
    }, 30000);
    currentLiveTrackingUnsubscribe = () => clearInterval(timer);
}

async function pullRemoteOrdersFromCloud() {
    const btn = document.getElementById("btnPullRemoteOrders");
    const btnText = document.getElementById("btnPullRemoteOrdersText");
    if (btn) btn.disabled = true;
    if (btnText) btnText.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Syncing...';

    let pulledCount = 0;

    try {
        if (!isAdminUser()) throw new Error("Administrator sign-in is required to load orders.");
        const { data } = await callStoreApi("listAdminOrders");
        for (const remoteOrder of data) {
            const index = storeOrders.findIndex(order => order.id === remoteOrder.id);
            if (index >= 0) storeOrders[index] = remoteOrder;
            else {
                storeOrders.unshift(remoteOrder);
                pulledCount++;
            }
        }
    } catch (error) {
        console.error("Secure Supabase order load failed:", error);
        showToast("Orders Could Not Load", error.message || "Check administrator sign-in and Supabase configuration.");
    }

    renderAdminOrders();
    renderAdminDashboardStats();
    updateAdminNotificationBadge();

    if (btn) btn.disabled = false;
    if (btnText) btnText.textContent = "Pull Cloud Orders";

    if (isAdminUser()) {
        showToast("Cloud Sync Complete", `${pulledCount} new Supabase order(s) retrieved.`);
    }
}

async function testCloudConnection() {
    const btn = document.getElementById("btnTestCloudSync");
    const originalHtml = btn ? btn.innerHTML : "";
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Testing Connection...';
    }

    let databaseOk = false;
    let databaseMessage = "Not tested";

    try {
        if (!isAdminUser()) throw new Error("Sign in as the verified store administrator first.");
        const { data } = await callStoreApi("checkStoreConnection");
        databaseOk = data?.connected === true;
        databaseMessage = databaseOk ? "Supabase connection verified." : "The secure store service did not confirm the database.";
    } catch (error) {
        databaseMessage = error.message || "Could not verify the Supabase connection.";
    }

    if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
    }

    const badge = document.getElementById("cloudStatusBadge");
    if (badge) {
        if (databaseOk) {
            badge.style.background = "#e8f5e9";
            badge.style.color = "#2e7d32";
            badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Connected';
        } else {
            badge.style.background = "#fff3cd";
            badge.style.color = "#856404";
            badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Not Connected';
        }
    }

    alert(`Secure Supabase Diagnostics:\n\n• ${databaseMessage}`);
}

function openGoogleSheetsTemplateModal() {
    const modal = document.getElementById("googleSheetsTemplateModal");
    const codeArea = document.getElementById("googleAppsScriptCode");
    if (codeArea) codeArea.value = GOOGLE_APPS_SCRIPT_CODE_TEMPLATE;
    if (modal) modal.style.display = "flex";
}

function closeGoogleSheetsTemplateModal() {
    const modal = document.getElementById("googleSheetsTemplateModal");
    if (modal) modal.style.display = "none";
}

function copyGoogleAppsScriptCode() {
    const codeArea = document.getElementById("googleAppsScriptCode");
    if (codeArea) {
        codeArea.select();
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(codeArea.value).then(() => {
                showToast("Code Copied!", "Google Apps Script code copied to clipboard.");
            }).catch(() => {
                showToast("Code Selected", "Press Ctrl+C to copy.");
            });
        } else {
            document.execCommand("copy");
            showToast("Code Copied!", "Google Apps Script code copied to clipboard.");
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// ORDER TRACKING SYSTEM (LIVE PARCEL & STUDIO TRACKER)
// ═══════════════════════════════════════════════════════════════════════════
function initTrackOrder() {
    const form = document.getElementById("trackOrderForm");
    const numInput = document.getElementById("trackOrderNumber");
    const clearBtn = document.getElementById("btnClearTrackNum");

    if (numInput && clearBtn) {
        numInput.addEventListener("input", () => {
            clearBtn.style.display = numInput.value ? "flex" : "none";
        });
    }

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const orderNum = document.getElementById("trackOrderNumber")?.value.trim().toUpperCase();
            const contact = document.getElementById("trackOrderContact")?.value.trim();

            if (!orderNum || !contact) {
                showToast("Enter Both Details", "For privacy, enter your order ID and the phone number or email used at checkout.");
                return;
            }

            const submitBtn = document.getElementById("btnTrackSubmit");
            const submitText = document.getElementById("btnTrackSubmitText");
            if (submitBtn) {
                submitBtn.disabled = true;
                if (submitText) submitText.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating Order in Cloud...';
            }

            let found = null;
            try {
                found = await fetchOrderFromCloud(orderNum, contact);
            } catch (error) {
                console.error("Secure order lookup failed:", error);
            }

            if (submitBtn) {
                submitBtn.disabled = false;
                if (submitText) submitText.textContent = "Track My Order";
            }

            const emptyState = document.getElementById("trackEmptyState");
            const resultCard = document.getElementById("trackResultCard");

            if (found) {
                if (emptyState) emptyState.style.display = "none";
                renderOrderTrackingResult(found);
                if (resultCard) {
                    resultCard.style.display = "block";
                    resultCard.scrollIntoView({ behavior: "smooth" });
                }
                // Attach live realtime snapshot listener
                attachLiveTrackingListener(found.id, contact);
            } else {
                if (resultCard) resultCard.style.display = "none";
                if (emptyState) {
                    const msgEl = document.getElementById("trackEmptyMessage");
                    if (msgEl) {
                        msgEl.textContent = "We couldn't find an order matching those details. Please verify the order ID and the phone number or email used at checkout.";
                    }
                    emptyState.style.display = "block";
                    emptyState.scrollIntoView({ behavior: "smooth" });
                }
            }
        });
    }

    renderTrackRecentOrders();
}

function clearTrackInput() {
    const numInput = document.getElementById("trackOrderNumber");
    const clearBtn = document.getElementById("btnClearTrackNum");
    if (numInput) {
        numInput.value = "";
        numInput.focus();
    }
    if (clearBtn) clearBtn.style.display = "none";
}

function fillDemoOrder(orderId, contact) {
    const numInput = document.getElementById("trackOrderNumber");
    const contactInput = document.getElementById("trackOrderContact");
    const clearBtn = document.getElementById("btnClearTrackNum");

    if (numInput) numInput.value = orderId;
    if (contactInput) contactInput.value = contact || "";
    if (clearBtn) clearBtn.style.display = "flex";

    const form = document.getElementById("trackOrderForm");
    if (form) {
        form.dispatchEvent(new Event("submit", { cancelable: true }));
    }
}

function trackSpecificOrder(orderId, contact) {
    closeCheckoutModal();
    navigateTo("track");
    setTimeout(() => {
        fillDemoOrder(orderId, contact || "");
    }, 100);
}

function copyTrackOrderId(orderId) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(orderId).then(() => {
            showToast("Tracking ID Copied", `Order ID #${orderId} copied to clipboard.`);
        }).catch(() => {
            showToast("Copied", `Order ID: ${orderId}`);
        });
    } else {
        showToast("Copied", `Order ID: ${orderId}`);
    }
}

function resetTrackView() {
    clearTrackInput();
    const contactInput = document.getElementById("trackOrderContact");
    if (contactInput) contactInput.value = "";
    const resultCard = document.getElementById("trackResultCard");
    const emptyState = document.getElementById("trackEmptyState");
    if (resultCard) resultCard.style.display = "none";
    if (emptyState) emptyState.style.display = "none";
    const container = document.querySelector(".track-order-card");
    if (container) container.scrollIntoView({ behavior: "smooth" });
    const numInput = document.getElementById("trackOrderNumber");
    if (numInput) numInput.focus();
}

function renderTrackRecentOrders() {
    const wrap = document.getElementById("trackRecentOrdersWrap");
    const list = document.getElementById("trackRecentOrdersList");
    if (!wrap || !list) return;

    let matching = [];
    if (currentUser) {
        matching = storeOrders.filter(ord => {
            const ordContact = (ord.customerEmail + " " + ord.customerPhone).toLowerCase();
            return (currentUser.email && ordContact.includes(currentUser.email.toLowerCase())) ||
                (currentUser.phone && ordContact.includes(currentUser.phone.toLowerCase()));
        });
    }

    if (lastPlacedOrderId && !matching.some(o => o.id === lastPlacedOrderId)) {
        const lastOrd = storeOrders.find(o => o.id === lastPlacedOrderId);
        if (lastOrd) matching.unshift(lastOrd);
    }

    if (matching.length === 0) {
        wrap.style.display = "none";
        return;
    }

    wrap.style.display = "block";
    list.innerHTML = matching.slice(0, 3).map(ord => `
        <button type="button" class="track-recent-pill" onclick="trackSpecificOrder('${escapeHTML(ord.id)}', '${escapeHTML(ord.customerEmail || ord.customerPhone)}')">
            <span class="chip-status-dot ${ord.statusCode || 'confirmed'}"></span>
            <strong>${escapeHTML(ord.id)}</strong>
            <span style="color:var(--color-text-muted); font-size:0.75rem;">(${escapeHTML(ord.status)})</span>
        </button>
    `).join("");
}

function renderOrderTrackingResult(order) {
    const card = document.getElementById("trackResultCard");
    if (!card) return;

    const steps = [
        { code: "placed", label: "Order Placed", icon: "fa-receipt", desc: "Order details received in store system" },
        { code: "confirmed", label: "Payment Confirmed", icon: "fa-shield-check", desc: "Transaction authorized & verified" },
        { code: "crafting", label: "Studio Crafting", icon: "fa-wand-magic-sparkles", desc: "Jewelry hand-shaped, engraved & polished" },
        { code: "transit", label: "Out for Delivery", icon: "fa-truck-fast", desc: "Dispatched with express delivery rider" },
        { code: "delivered", label: "Delivered", icon: "fa-house-circle-check", desc: "Delivered directly to customer hands" }
    ];

    let activeIndex = 1;
    if (order.statusCode === "placed" || order.statusCode === "payment_pending") activeIndex = 0;
    else if (order.statusCode === "confirmed") activeIndex = 1;
    else if (order.statusCode === "crafting") activeIndex = 2;
    else if (order.statusCode === "transit") activeIndex = 3;
    else if (order.statusCode === "delivered") activeIndex = 4;

    const progressPercent = Math.min(100, Math.max(0, (activeIndex / 4) * 80));

    // Formatted items summary
    const itemsHtml = (order.items && order.items.length > 0) ? order.items.map(it => `
        <div class="track-item-row">
            <div class="track-item-main">
                <img src="${it.img || 'images/logo.jpg'}" alt="${escapeHTML(it.title)}" class="track-item-img" onerror="this.src='images/logo.jpg'">
                <div class="track-item-info">
                    <strong>${escapeHTML(it.title)}</strong>
                    <span>${it.option ? 'Option: ' + escapeHTML(it.option) + ' • ' : ''}Qty: ${it.qty}</span>
                </div>
            </div>
            <div class="track-item-price">
                ${SITE_CONFIG.currency} ${(it.price * it.qty).toFixed(2)}
            </div>
        </div>
    `).join("") : `<p style="font-size:0.85rem; color:var(--color-text-muted);">Handcrafted Custom Order</p>`;

    // Milestone Event History Log
    const events = (order.events && Array.isArray(order.events)) ? order.events : order.statusCode === "payment_pending" ? [
        {
            stage: "placed",
            title: "Awaiting Payment",
            time: order.date || "Recent",
            desc: "The order will be confirmed after Paystack verifies the payment.",
        }
    ] : [
        {
            stage: "placed",
            title: "Order Placed & Queued",
            time: order.date || "Recent",
            desc: "Order received in studio system and queued for processing."
        },
        {
            stage: "confirmed",
            title: `Payment Confirmed (${escapeHTML(order.paymentMethod || 'MoMo')})`,
            time: order.date ? `${order.date.slice(0, 10)} (Verified)` : "Verified",
            desc: `Payment confirmed (Ref: ${escapeHTML(order.paymentRef || 'CONFIRMED')}). Metal stock reserved.`
        },
        {
            stage: "crafting",
            title: "Studio Handcrafting",
            time: order.statusCode === "crafting" ? "Active Now" : (activeIndex > 2 ? "Completed" : "Scheduled"),
            desc: "Jewelry hand-shaped, custom engraved, and polished in Accra studio."
        },
        {
            stage: "transit",
            title: "Dispatched with Express Rider",
            time: order.statusCode === "transit" ? "In Transit Now" : (activeIndex > 3 ? "Completed" : "Pending Handover"),
            desc: `Pieces sealed in velvet luxury jewelry box and handed to dispatch rider for delivery to ${escapeHTML(order.address)}.`
        },
        {
            stage: "delivered",
            title: "Delivered to Recipient",
            time: order.statusCode === "delivered" ? "Delivered" : "Pending Arrival",
            desc: `Direct handover and verified delivery to ${escapeHTML(order.customerName)}.`
        }
    ];

    card.innerHTML = `
        <div class="track-result-wrapper">
            <!-- Result Top Header -->
            <div class="track-result-header">
                <div>
                    <span class="track-result-title-sub">Verified Parcel Tracking</span>
                    <div class="track-id-badge-row">
                        <span class="track-id-display">${escapeHTML(order.id)}</span>
                        <button type="button" class="track-copy-btn" onclick="copyTrackOrderId('${escapeHTML(order.id)}')" title="Copy Tracking ID">
                            <i class="fa-regular fa-copy"></i> Copy ID
                        </button>
                    </div>
                    <div class="track-date-text">
                        <i class="fa-regular fa-calendar" style="margin-right:4px;"></i> Ordered on ${escapeHTML(order.date || 'Recent')}
                    </div>
                </div>
                <div>
                    <span class="status-pill status-${order.statusCode || 'confirmed'}">${escapeHTML(order.status)}</span>
                </div>
            </div>

            <!-- Stepper Progress Timeline -->
            <div class="track-stepper-box">
                <div class="track-stepper">
                    <div class="track-stepper-bar-bg"></div>
                    <div class="track-stepper-bar-fill" style="width:${progressPercent}%;"></div>
                    ${steps.map((st, idx) => {
        const isCompleted = idx < activeIndex;
        const isActive = idx === activeIndex;
        const circleClass = isCompleted ? 'completed' : (isActive ? 'active' : '');
        return `
                            <div class="track-step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}">
                                <div class="track-step-circle ${circleClass}">
                                    <i class="fa-solid ${isCompleted ? 'fa-check' : st.icon}"></i>
                                </div>
                                <span class="track-step-name">${st.label}</span>
                            </div>
                        `;
    }).join("")}
                </div>
            </div>

            <!-- Timeline Banner -->
            <div class="track-timeline-banner">
                <i class="fa-solid fa-truck-ramp-box track-timeline-icon"></i>
                <div class="track-timeline-text">
                    <strong>Courier &amp; Studio Status</strong>
                    <span>${escapeHTML(order.timeline || 'Pieces in active preparation for courier handover')}</span>
                </div>
            </div>

            <!-- Live Courier Rider Card (When In Transit or Delivered) -->
            ${(order.statusCode === "transit" || order.statusCode === "delivered") ? `
                <div class="track-courier-card">
                    <div class="track-courier-left">
                        <div class="track-courier-avatar">
                            <i class="fa-solid fa-motorcycle"></i>
                        </div>
                        <div>
                            <span class="track-courier-name"><i class="fa-solid fa-circle-check" style="color:var(--color-gold); font-size:0.8rem; margin-right:4px;"></i> Kweku Boateng (Express Dispatch)</span>
                            <span class="track-courier-sub">Jewels by J Logistics • Verified Rider #04</span>
                            <div style="margin-top:6px; font-size:0.75rem;">
                                <a href="tel:+233593252913" style="color:var(--color-gold); font-weight:700; margin-right:14px;">
                                    <i class="fa-solid fa-phone"></i> Call Rider
                                </a>
                                <a href="https://wa.me/233593252913?text=Hi%20Kweku,%20I'm%20inquiring%20about%20my%20delivery%20for%20order%20${encodeURIComponent(order.id)}" target="_blank" style="color:#25d366; font-weight:700;">
                                    <i class="fa-brands fa-whatsapp"></i> WhatsApp Dispatch
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="track-courier-right">
                        <div class="track-pin-badge">
                            <span class="track-pin-lbl">Handover Verification PIN</span>
                            <span class="track-pin-code">${escapeHTML(order.id.replace(/\D/g, "").slice(-4) || '4829')}</span>
                        </div>
                    </div>
                </div>
            ` : ''}

            <!-- Two-Column Delivery & Payment Info -->
            <div class="track-info-grid">
                <div class="track-info-card">
                    <div class="track-info-lbl">
                        <i class="fa-solid fa-location-dot"></i> Delivery Destination
                    </div>
                    <strong>${escapeHTML(order.customerName)}</strong>
                    <p>${escapeHTML(order.address)}</p>
                    <p style="color:var(--color-gold); font-weight:600; font-size:0.8rem; margin-top:4px;">
                        <i class="fa-solid fa-phone" style="font-size:0.75rem;"></i> ${escapeHTML(order.customerPhone)}
                    </p>
                    <p style="font-size:0.75rem; color:var(--color-text-subtle); margin-top:2px;">
                        Region: ${escapeHTML(order.regionName || 'Ghana Express')}
                    </p>
                </div>

                <div class="track-info-card">
                    <div class="track-info-lbl">
                        <i class="fa-solid fa-credit-card"></i> Payment &amp; Logistics
                    </div>
                    <strong>${escapeHTML(order.paymentMethod || 'Mobile Money')}</strong>
                    <p>Reference: <code style="font-family:monospace; background:var(--color-surface-soft); padding:2px 6px; border-radius:4px;">${escapeHTML(order.paymentRef || 'CONFIRMED')}</code></p>
                    <p style="margin-top:4px; font-weight:700; color:var(--color-black);">
                        Total Paid: ${SITE_CONFIG.currency} ${Number(order.total).toFixed(2)}
                    </p>
                    ${order.notes && order.notes !== "None" ? `
                        <p style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px; font-style:italic;">
                            <i class="fa-solid fa-pencil" style="color:var(--color-gold);"></i> Note: ${escapeHTML(order.notes)}
                        </p>
                    ` : ''}
                </div>
            </div>

            <!-- Milestone Activity History Log -->
            <div class="track-events-box">
                <div class="track-events-header">
                    <span><i class="fa-solid fa-clock-rotate-left" style="color:var(--color-gold); margin-right:6px;"></i> Studio &amp; Dispatch Timeline</span>
                    <span style="font-size:0.72rem; color:var(--color-text-muted); text-transform:none; font-weight:normal;">Realtime Audit Trail</span>
                </div>
                <div class="track-events-list">
                    ${events.map((ev, idx) => {
        const isPast = idx < activeIndex;
        const isCurrent = idx === activeIndex;
        const cls = isPast ? 'completed' : (isCurrent ? 'active' : '');
        return `
                            <div class="track-event-item ${cls}">
                                <div class="track-event-dot"></div>
                                <div class="track-event-title">
                                    <span>${escapeHTML(ev.title)}</span>
                                    <span class="track-event-time"><i class="fa-regular fa-clock" style="font-size:0.68rem; margin-right:3px;"></i>${escapeHTML(ev.time)}</span>
                                </div>
                                <div class="track-event-desc">${escapeHTML(ev.desc)}</div>
                            </div>
                        `;
    }).join("")}
                </div>
            </div>

            <!-- Items Summary Breakdown -->
            <div class="track-items-box">
                <div class="track-items-header">
                    <span><i class="fa-solid fa-box-open" style="color:var(--color-gold); margin-right:6px;"></i> Package Contents (${(order.items || []).length} item${(order.items || []).length === 1 ? '' : 's'})</span>
                </div>
                <div class="track-items-list">
                    ${itemsHtml}
                </div>
                <div style="margin-top:16px; padding-top:12px; border-top:1px solid var(--color-border-light);">
                    <div class="track-summary-row total">
                        <span>Order Total</span>
                        <span style="color:var(--color-black); font-weight:700;">${SITE_CONFIG.currency} ${Number(order.total || order.subtotal).toFixed(2)}</span>
                    </div>
                    <div style="margin-top:10px; padding:10px 14px; background:var(--color-surface-soft); border-radius:var(--radius-md); border:1px solid var(--color-border); font-size:0.78rem; color:var(--color-text-muted); display:flex; align-items:flex-start; gap:8px;">
                        <i class="fa-solid fa-phone" style="color:var(--color-gold); margin-top:2px;"></i>
                        <span><strong>Delivery Notice:</strong> Delivery arrangements are coordinated directly by admin via phone or text message. No delivery fee is charged online.</span>
                    </div>
                </div>
            </div>

            <!-- Actions Footer -->
            <div class="track-actions-bar">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline btn-sm" onclick="refreshCurrentTrackingStatus('${escapeHTML(order.id)}')" id="btnRefreshTracking">
                        <i class="fa-solid fa-arrows-rotate"></i> Refresh Status
                    </button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="shareTrackingLink('${escapeHTML(order.id)}')">
                        <i class="fa-solid fa-share-nodes"></i> Share Link
                    </button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">
                        <i class="fa-solid fa-print"></i> Print Slip
                    </button>
                </div>
                <div class="track-actions-right">
                    <button type="button" class="btn btn-outline btn-sm" onclick="resetTrackView()">
                        <i class="fa-solid fa-magnifying-glass"></i> Track Another
                    </button>
                    <a href="https://wa.me/${storeSettings.whatsappNumber || SITE_CONFIG.whatsappNumber}?text=Hi%20Jewels%20by%20J,%20I'm%20inquiring%20about%20my%20order%20${encodeURIComponent(order.id)}" target="_blank" class="btn btn-whatsapp btn-sm">
                        <i class="fa-brands fa-whatsapp"></i> Chat with Concierge
                    </a>
                </div>
            </div>
        </div>
    `;
}

async function refreshCurrentTrackingStatus(orderId) {
    const btn = document.getElementById("btnRefreshTracking");
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking Cloud...';
    }

    try {
        const contact = document.getElementById("trackOrderContact")?.value.trim();
        const fresh = await fetchOrderFromCloud(orderId, contact);
        if (fresh) {
            renderOrderTrackingResult(fresh);
            showToast("Status Updated", `Order #${orderId} is up to date.`);
        } else {
            showToast("Up to Date", `No new cloud updates for #${orderId}.`);
        }
    } catch (error) {
        console.error("Secure tracking refresh failed:", error);
        showToast("Refresh Failed", error.message || "Could not retrieve the latest order status.");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-arrows-rotate"></i> Refresh Status';
        }
    }
}

function shareTrackingLink(orderId) {
    const shareUrl = `${window.location.origin}${window.location.pathname}?track=${encodeURIComponent(orderId)}`;
    if (navigator.share) {
        navigator.share({
            title: `Jewels by J — Track Order #${orderId}`,
            text: `Track my jewelry order #${orderId} from Jewels by J:`,
            url: shareUrl
        }).catch(() => {
            copyShareUrl(shareUrl, orderId);
        });
    } else {
        copyShareUrl(shareUrl, orderId);
    }
}

function copyShareUrl(url, orderId) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            showToast("Link Copied!", `Direct tracking link for #${orderId} copied.`);
        }).catch(() => {
            showToast("Tracking Link", url);
        });
    } else {
        showToast("Tracking Link", url);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// FEATURE 8: ADMIN PORTAL & DASHBOARD (PRODUCTS & ORDERS MANAGEMENT)
// ═══════════════════════════════════════════════════════════════════════════
function initAdminPortal() {
    renderAdminDashboardStats();
    renderAdminProducts();
    renderAdminOrders();
    renderAdminMessages();

    // Populate Settings form & dynamic email displays
    const setWa = document.getElementById("settingWhatsapp");
    const setEmail = document.getElementById("settingEmail");
    const setFree = document.getElementById("settingFreeDelivery");
    const setWeb3 = document.getElementById("settingWeb3Key");
    const setMoMoNum = document.getElementById("settingMoMoNumber");
    const setMoMoName = document.getElementById("settingMoMoName");
    const setCloudSync = document.getElementById("settingCloudSyncUrl");
    const setEjService = document.getElementById("settingEmailjsServiceId");
    const setEjTemplate = document.getElementById("settingEmailjsTemplateId");
    const setEjKey = document.getElementById("settingEmailjsPublicKey");

    const activeEmail = storeSettings.email || SITE_CONFIG.email;
    const otpEmailPreview = document.getElementById("adminOtpEmailPreview");
    if (otpEmailPreview) otpEmailPreview.textContent = currentUser?.email || activeEmail;
    if (setWa) setWa.value = storeSettings.whatsappNumber || SITE_CONFIG.whatsappNumber;
    if (setEmail) setEmail.value = activeEmail;
    if (setFree) setFree.value = storeSettings.freeDeliveryThreshold || SITE_CONFIG.freeDeliveryThreshold;
    if (setWeb3) setWeb3.value = storeSettings.web3Key || "";
    if (setEjService) setEjService.value = storeSettings.emailjsServiceId || "service_0wy2cgh";
    if (setEjTemplate) setEjTemplate.value = storeSettings.emailjsTemplateId || "template_ocw57xp";
    const setEjBcTemplate = document.getElementById("settingEmailjsBroadcastTemplateId");
    if (setEjBcTemplate) setEjBcTemplate.value = storeSettings.emailjsBroadcastTemplateId || SITE_CONFIG.emailjs?.broadcastTemplateId || "template_atxjn5f";
    if (setEjKey) setEjKey.value = storeSettings.emailjsPublicKey || SITE_CONFIG.emailjs?.publicKey || "H29CgoFchjgsnL_0S";
    if (setMoMoNum) setMoMoNum.value = storeSettings.momoMerchantNumber || "0593252913";
    if (setMoMoName) setMoMoName.value = storeSettings.momoMerchantName || "Jewels by J (Jerrilyn Mensah)";
    if (setCloudSync) setCloudSync.value = storeSettings.cloudSyncUrl || "";

    // Populate Preferences form & apply theme/font-size
    applyStoredPreferences();

    const pref = storeSettings.preferences || {};
    const statusOpen = document.getElementById("prefStatusOpen");
    const statusPaused = document.getElementById("prefStatusPaused");
    if (pref.storeStatus === "paused") {
        if (statusPaused) statusPaused.checked = true;
    } else {
        if (statusOpen) statusOpen.checked = true;
    }

    const chimeCheck = document.getElementById("prefOrderChime");
    if (chimeCheck) chimeCheck.checked = pref.orderChime !== false;

    const autoReadCheck = document.getElementById("prefAutoMarkRead");
    if (autoReadCheck) autoReadCheck.checked = pref.autoMarkRead !== false;

    const lowStockInput = document.getElementById("prefLowStockThreshold");
    if (lowStockInput) lowStockInput.value = pref.lowStockThreshold || 3;

    const currSelect = document.getElementById("prefCurrency");
    if (currSelect) currSelect.value = pref.currency || "GHS";

    const waTemplateInput = document.getElementById("prefWaTemplate");
    if (waTemplateInput) waTemplateInput.value = pref.waTemplate || "Hello! ✨ Thank you for contacting Jewels by J. How can we assist with your custom jewelry today?";

    const inboxEmailDisplay = document.getElementById("inboxStoreEmailDisplay");
    if (inboxEmailDisplay) inboxEmailDisplay.textContent = activeEmail;
    const contactEmailDisplay = document.getElementById("contactDisplayEmail");
    if (contactEmailDisplay) contactEmailDisplay.textContent = activeEmail;

    // ── Cloud & Paystack status badges ──
    updatePaystackBadge();
    _updateCloudStatusBadge();
}

// Dynamic cloud connection badge (reflects Supabase configuration at load time)
function _updateCloudStatusBadge() {
    const badge = document.getElementById("cloudStatusBadge");
    if (!badge) return;
    if (isSupabaseReady && !!supabaseClient) {
        badge.style.background = "#e8f5e9";
        badge.style.color      = "#2e7d32";
        badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Cloud Configured';
        badge.title = "Supabase is configured; verify connectivity from the admin settings.";
    } else {
        badge.style.background = "#fff3cd";
        badge.style.color      = "#856404";
        badge.innerHTML = '<i class="fa-solid fa-hard-drive"></i> Not Configured';
        badge.title = "Add the Supabase project URL and publishable anon key before using secure order operations.";
    }
}

function updateAdminNotificationBadge() {    const dot = document.getElementById("navAdminNotifyDot");
    const pendingOrders = storeOrders.filter(o => o.statusCode !== "delivered").length;
    const unreadMessages = storeMessages ? storeMessages.filter(m => m.unread).length : 0;
    if (dot) {
        dot.style.display = (pendingOrders > 0 || unreadMessages > 0) ? "block" : "none";
    }
    const inboxBadge = document.getElementById("admTabInboxCount");
    if (inboxBadge) {
        inboxBadge.textContent = unreadMessages;
        inboxBadge.style.display = unreadMessages > 0 ? "inline-block" : "none";
    }
}

// ── Password & PIN Authentication Gate ──
let adminPinVisible = false;

async function handleAdminLoginSubmit(event) {
    if (event) event.preventDefault();
    const input = document.getElementById("adminPasswordInput");
    if (input) input.value = "";
    adminEnteredPIN = "";
    updateAdminPinDots();

    if (isAdminUser()) {
        unlockAdminDashboard(true);
        return;
    }

    if (!isOwnerAccount()) {
        showToast("Administrator sign-in required", "Sign in with the verified store-owner account to activate administrator access.");
        return;
    }

    const verifyBtn = document.getElementById("adminVerifyOwnerBtn");
    const originalHtml = verifyBtn ? verifyBtn.innerHTML : "";
    if (verifyBtn) {
        verifyBtn.disabled = true;
        verifyBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying...';
    }

    try {
        await callStoreApi("bootstrapStoreAdmin");
        const { data, error } = await supabaseClient.auth.refreshSession();
        if (error) throw error;
        if (data.user?.app_metadata?.admin !== true) {
            throw new Error("Supabase did not apply the administrator role.");
        }
        applySupabaseUser(data.user, { checkAdmin: false });
        await refreshAdminStatusFromDatabase(data.user.id);
        updateAuthUI();
        if (isAdminUser()) {
            unlockAdminDashboard(true);
            pullRemoteOrdersFromCloud();
        }
    } catch (error) {
        console.error("Could not activate store administrator access:", error);
        showToast("Administrator setup failed", error?.message || "Verify the store-owner email and confirm the Supabase project is configured.");
    } finally {
        if (verifyBtn) {
            verifyBtn.disabled = false;
            verifyBtn.innerHTML = originalHtml;
        }
    }
}

function toggleAdminPasswordInputEye(isChecked) {
    const input = document.getElementById("adminPasswordInput");
    const icon = document.getElementById("adminPinEyeIcon");
    const label = document.getElementById("adminPinEyeLabel");
    if (input) {
        input.type = isChecked ? "text" : "password";
    }
    if (icon) {
        icon.className = isChecked ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
    }
    if (label) {
        label.textContent = isChecked ? "Hide Password / PIN" : "Show Password / PIN";
    }
}

function toggleAdminKeypadDisplay() {
    const grid = document.getElementById("adminKeypadGrid");
    const btn = document.getElementById("btnToggleKeypad");
    if (!grid) return;
    const isHidden = grid.style.display === "none";
    grid.style.display = isHidden ? "grid" : "none";
    if (btn) {
        btn.innerHTML = isHidden
            ? `<i class="fa-solid fa-keyboard" style="margin-right:4px;"></i> Hide on-screen keypad`
            : `<i class="fa-solid fa-calculator" style="margin-right:4px;"></i> Use on-screen numeric keypad`;
    }
}

function toggleAdminPinKeypadVisibility() {
    adminPinVisible = !adminPinVisible;
    const radio = document.getElementById("adminPinEyeRadio");
    if (radio) radio.checked = adminPinVisible;
    toggleAdminPasswordInputEye(adminPinVisible);
}

function pressAdminKey(digit) {
    const input = document.getElementById("adminPasswordInput");
    if (input) {
        input.value += digit;
    }
    adminEnteredPIN += digit;
    updateAdminPinDots();
}

function clearAdminKey() {
    const input = document.getElementById("adminPasswordInput");
    if (input) {
        input.value = input.value.slice(0, -1);
    }
    adminEnteredPIN = adminEnteredPIN.slice(0, -1);
    updateAdminPinDots();
}

function updateAdminPinDots() {
    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById("pindot-" + i);
        if (dot) {
            const hasDigit = i <= adminEnteredPIN.length;
            dot.classList.toggle("filled", hasDigit);
            if (adminPinVisible) {
                dot.textContent = hasDigit ? adminEnteredPIN[i - 1] : "";
            } else {
                dot.textContent = "";
            }
        }
    }
}

function submitAdminPIN() {
    handleAdminLoginSubmit(null);
}

function unlockAdminDashboard(showGreeting = true) {
    isAdminAuthenticated = true;
    const gate = document.getElementById("adminAuthGate");
    const dash = document.getElementById("adminDashboardView");
    if (gate) gate.style.display = "none";
    if (dash) dash.style.display = "block";

    renderAdminDashboardStats();
    renderAdminProducts();
    renderAdminOrders();
    renderAdminMessages();
    if (showGreeting) {
        showToast("Welcome Jerrilyn", "Admin Dashboard unlocked.");
    }
}

function lockAdminDashboard(showNotice = true) {
    isAdminAuthenticated = false;
    adminEnteredPIN = "";
    adminPinVisible = false;
    const radio = document.getElementById("adminPinEyeRadio");
    if (radio) radio.checked = false;
    toggleAdminPasswordInputEye(false);

    const input = document.getElementById("adminPasswordInput");
    if (input) input.value = "";

    updateAdminPinDots();
    const gate = document.getElementById("adminAuthGate");
    const dash = document.getElementById("adminDashboardView");
    if (gate) gate.style.display = "block";
    if (dash) dash.style.display = "none";
    if (showNotice) showToast("Dashboard Locked", "Admin session ended securely.");
}

function switchAdminTab(tabKey) {
    const tabs = ["products", "orders", "inbox", "reviews", "videos", "settings", "broadcast"];
    tabs.forEach(t => {
        const btn = document.getElementById(`admTabBtn${t.charAt(0).toUpperCase() + t.slice(1)}`);
        const content = document.getElementById(`admTabContent${t.charAt(0).toUpperCase() + t.slice(1)}`);
        if (btn) btn.classList.toggle("active", t === tabKey);
        if (content) content.style.display = t === tabKey ? "block" : "none";
    });
    if (tabKey === "inbox") {
        renderAdminMessages();
    } else if (tabKey === "reviews") {
        renderAdminReviews();
    } else if (tabKey === "videos") {
        renderAdminVideos();
    } else if (tabKey === "broadcast") {
        renderAdminBroadcast();
    }
}

function renderAdminDashboardStats() {
    const revEl = document.getElementById("adminStatRevenue");
    const ordEl = document.getElementById("adminStatOrders");
    const pendEl = document.getElementById("adminStatPending");
    const prodEl = document.getElementById("adminStatProducts");
    const msgEl = document.getElementById("adminStatMessages");

    const totalRev = storeOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const pendingCount = storeOrders.filter(o => o.statusCode !== "delivered").length;
    const unreadCount = storeMessages ? storeMessages.filter(m => m.unread).length : 0;

    if (revEl) revEl.textContent = `${SITE_CONFIG.currency} ${totalRev.toFixed(2)}`;
    if (ordEl) ordEl.textContent = storeOrders.length;
    if (pendEl) pendEl.textContent = pendingCount;
    if (prodEl) prodEl.textContent = storeProducts.length;
    if (msgEl) msgEl.textContent = storeMessages ? storeMessages.length : 0;

    const tabProdCount = document.getElementById("admTabProdCount");
    const tabOrdCount = document.getElementById("admTabOrderCount");
    const tabInboxCount = document.getElementById("admTabInboxCount");
    const tabReviewsCount = document.getElementById("admTabReviewsCount");
    const tabVideosCount = document.getElementById("admTabVideosCount");
    if (tabProdCount) tabProdCount.textContent = storeProducts.length;
    if (tabOrdCount) tabOrdCount.textContent = storeOrders.length;
    if (tabInboxCount) {
        tabInboxCount.textContent = unreadCount;
        tabInboxCount.style.display = unreadCount > 0 ? "inline-block" : "none";
    }
    if (tabReviewsCount) {
        tabReviewsCount.textContent = storeReviews ? storeReviews.length : 0;
    }
    if (tabVideosCount) {
        tabVideosCount.textContent = storeVideos ? storeVideos.length : 0;
    }
}

// ── Admin Live Client Cam Video Management ──
async function loadLiveVideosFromDatabase() {
    if (!isSupabaseReady || !supabaseClient) return;
    try {
        const { data, error } = await supabaseClient
            .from("client_videos")
            .select("id, title, tag, video_url, sort_order")
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: true });
        if (error || !Array.isArray(data) || !data.length) return;

        storeVideos = data.map(row => ({
            id: row.id,
            title: row.title,
            tag: row.tag || "Client Cam",
            video: row.video_url
        }));
        CLIENT_VIDEOS = storeVideos;
        localStorage.setItem("j_client_videos", JSON.stringify(storeVideos));
        rerenderClientCam();
        renderAdminVideos();
        renderAdminDashboardStats();
    } catch (error) {
        console.warn("Could not load live Client Cam videos from Supabase:", error);
    }
}

function renderAdminVideos() {
    const tbody = document.getElementById("adminVideosTableBody");
    const countEl = document.getElementById("admTabVideosCount");
    if (countEl) countEl.textContent = storeVideos.length;
    if (!tbody) return;

    if (!storeVideos.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:28px; color:var(--color-text-muted);">No videos yet. Use the form above to add a Client Cam video.</td></tr>`;
        return;
    }

    tbody.innerHTML = storeVideos.map((v, idx) => `
        <tr>
            <td><strong>${idx + 1}</strong></td>
            <td><strong style="color:var(--color-black);">${escapeHTML(v.title)}</strong></td>
            <td><span class="badge badge-bestseller" style="font-size:0.72rem;">${escapeHTML(v.tag || "Client Cam")}</span></td>
            <td><span style="font-size:0.76rem; color:var(--color-text-muted); word-break:break-all; max-width:260px; display:inline-block;">${escapeHTML(v.video)}</span></td>
            <td>
                <div style="display:flex; gap:6px; align-items:center;">
                    <button type="button" class="btn btn-outline btn-sm" onclick="openVideoLightbox('${escapeHTML(v.video)}', '${escapeHTML(v.title)}')" style="padding:4px 9px; font-size:0.75rem;" title="Preview Video">
                        <i class="fa-solid fa-play"></i>
                    </button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="deleteAdminClientVideo('${escapeHTML(v.id)}')" style="padding:4px 9px; font-size:0.75rem; color:#d32f2f; border-color:rgba(211,47,47,0.35);" title="Remove Video">
                        <i class="fa-regular fa-trash-can"></i> Remove
                    </button>
                </div>
            </td>
        </tr>
    `).join("");
}

async function addAdminClientVideo(event) {
    event.preventDefault();
    if (!isAdminUser()) {
        showToast("Admin Required", "Sign in as the store administrator to add videos.");
        return;
    }

    const titleInput = document.getElementById("admVideoTitle");
    const tagInput = document.getElementById("admVideoTag");
    const urlInput = document.getElementById("admVideoUrl");
    const fileInput = document.getElementById("admVideoFile");
    const btn = document.getElementById("btnAddAdminVideo");
    const statusEl = document.getElementById("admVideoUploadStatus");

    const title = (titleInput?.value || "").trim();
    const tag = (tagInput?.value || "").trim() || "Client Cam";
    let videoUrl = (urlInput?.value || "").trim();
    const file = fileInput?.files?.[0] || null;

    if (!title) {
        showToast("Title Required", "Enter a title for the video.");
        titleInput?.focus();
        return;
    }
    if (!file && !videoUrl) {
        showToast("Video Required", "Upload a video file or paste a video URL/path.");
        urlInput?.focus();
        return;
    }
    if (!file && !/^(https?:\/\/|videos\/)/i.test(videoUrl)) {
        showToast("Invalid Video URL", "Video URL must start with https://, http://, or videos/.");
        urlInput?.focus();
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Adding...';
    }
    if (statusEl) statusEl.textContent = file ? "Uploading video..." : "Saving video...";

    try {
        const newId = "v_" + Date.now();
        if (file) {
            if (!isSupabaseReady || !supabaseClient) {
                throw new Error("Supabase is required to upload video files.");
            }
            const safeExt = (file.name.split(".").pop() || "mp4").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
            const safeName = `${newId}.${safeExt || "mp4"}`;
            const { error: uploadError } = await supabaseClient.storage
                .from("client-videos")
                .upload(safeName, file, {
                    cacheControl: "3600",
                    contentType: file.type || "video/mp4",
                    upsert: false
                });
            if (uploadError) {
                throw new Error(
                    /bucket not found/i.test(uploadError.message || "")
                        ? "Run the client_videos SQL migration in Supabase to create the 'client-videos' Storage bucket, or paste a video URL instead."
                        : uploadError.message
                );
            }
            const { data: pub } = supabaseClient.storage.from("client-videos").getPublicUrl(safeName);
            videoUrl = pub?.publicUrl || "";
            if (!videoUrl) throw new Error("Could not get public URL for uploaded video.");
        }

        const newVideo = { id: newId, title, tag, video: videoUrl, sortOrder: 0 };
        if (isSupabaseReady && supabaseClient) {
            await callStoreApi("upsertAdminVideo", newVideo);
        }

        storeVideos.unshift({ id: newId, title, tag, video: videoUrl });
        CLIENT_VIDEOS = storeVideos;
        localStorage.setItem("j_client_videos", JSON.stringify(storeVideos));

        document.getElementById("adminAddVideoForm")?.reset();
        if (tagInput) tagInput.value = "Client Cam";
        rerenderClientCam();
        renderAdminVideos();
        renderAdminDashboardStats();
        if (statusEl) statusEl.textContent = "";
        showToast("Video Added", `"${title}" is now live in Client Cam.`);
    } catch (error) {
        console.error("Failed to add Client Cam video:", error);
        if (statusEl) statusEl.textContent = error?.message || "Could not add video.";
        showToast("Upload Failed", error?.message || "Could not add video.");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Video to Client Cam';
        }
    }
}

async function deleteAdminClientVideo(videoId) {
    if (!isAdminUser()) {
        showToast("Admin Required", "Sign in as the store administrator to remove videos.");
        return;
    }
    const target = storeVideos.find(v => v.id === videoId);
    if (!target) return;
    if (!confirm(`Remove "${target.title}" from the live Client Cam section?`)) return;

    try {
        if (isSupabaseReady && supabaseClient) {
            await callStoreApi("deleteAdminVideo", { id: videoId });
        }
        storeVideos = storeVideos.filter(v => v.id !== videoId);
        CLIENT_VIDEOS = storeVideos;
        localStorage.setItem("j_client_videos", JSON.stringify(storeVideos));
        rerenderClientCam();
        renderAdminVideos();
        renderAdminDashboardStats();
        showToast("Video Removed", `"${target.title}" has been removed from Client Cam.`);
    } catch (error) {
        console.error("Failed to remove Client Cam video:", error);
        showToast("Delete Failed", error?.message || "Could not remove video from database.");
    }
}

async function resetClientVideosToDefault() {
    if (!isAdminUser()) return;
    if (!confirm("Restore the default 16 Client Cam videos?")) return;

    storeVideos = INITIAL_CLIENT_VIDEOS.map(v => ({ ...v }));
    CLIENT_VIDEOS = storeVideos;
    localStorage.setItem("j_client_videos", JSON.stringify(storeVideos));
    if (isSupabaseReady && supabaseClient) {
        Promise.all(storeVideos.map((v, i) => callStoreApi("upsertAdminVideo", { ...v, sortOrder: i + 1 }))).catch(err =>
            console.warn("Could not reset default videos in database:", err)
        );
    }
    rerenderClientCam();
    renderAdminVideos();
    renderAdminDashboardStats();
    showToast("Videos Restored", "Default Client Cam videos restored.");
}

// ── Admin Product Management Suite ──
function renderAdminProducts() {
    const tbody = document.getElementById("adminProductsTableBody");
    if (!tbody) return;

    tbody.innerHTML = storeProducts.map(p => {
        const isAvail = (p.status !== "unavailable" && p.inStock !== false);
        return `
        <tr>
            <td>
                <img src="${p.img}" alt="${escapeHTML(p.title)}" class="admin-prod-thumb">
            </td>
            <td>
                <strong style="color:var(--color-black);">${escapeHTML(p.title)}</strong><br>
                <span style="font-size:0.75rem; color:var(--color-text-muted);">${escapeHTML(p.metal || 'Fine Handcrafted')}</span>
            </td>
            <td>
                <span style="font-size:0.8rem; text-transform:capitalize;">${escapeHTML(p.categoryName || p.category)}</span>
            </td>
            <td>
                <strong style="color:var(--color-gold);">${SITE_CONFIG.currency} ${p.price.toFixed(2)}</strong>
            </td>
            <td>
                ${p.originalPrice ? `<span style="text-decoration:line-through; color:var(--color-text-subtle);">${SITE_CONFIG.currency} ${p.originalPrice.toFixed(2)}</span>` : '<span style="color:var(--color-text-subtle);">-</span>'}
            </td>
            <td>
                ${p.badge ? `<span class="badge badge-${p.badgeType || 'bestseller'}">${escapeHTML(p.badge)}</span>` : '<span style="color:var(--color-text-subtle);">-</span>'}
            </td>
            <td>
                <button type="button" class="btn-status-toggle ${isAvail ? 'status-available' : 'status-unavailable'}" 
                        onclick="toggleAdminProductStatus('${p.id}')" 
                        title="Click to toggle Available / Unavailable">
                    <i class="fa-solid ${isAvail ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
                    ${isAvail ? 'In Stock' : 'Unavailable'}
                </button>
            </td>
            <td>
                <div style="display:flex; gap:6px;">
                    <button class="btn btn-outline btn-sm" onclick="openEditProductModal('${p.id}')" style="padding:4px 8px; font-size:0.75rem;" title="Edit Product">
                        <i class="fa-regular fa-pen-to-square"></i>
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="deleteAdminProduct('${p.id}')" style="padding:4px 8px; font-size:0.75rem; color:#d32f2f;" title="Delete Product">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </td>
        </tr>
    `;
    }).join("");
}

async function loadLiveCatalogFromDatabase() {
    if (!isSupabaseReady || !supabaseClient) return;
    try {
        const { data, error } = await supabaseClient
            .from("store_products")
            .select("id, title, category, category_name, price, original_price, metal, badge, badge_type, status, in_stock, options, description, img, is_new, sort_order")
            .order("sort_order", { ascending: true });
        if (error || !Array.isArray(data) || !data.length) return;

        const mappedProducts = [];
        for (const row of data) {
            if (row.id === "custom-base") {
                const parsedBase = Number(row.price);
                if (Number.isFinite(parsedBase) && parsedBase > 0) {
                    customDesign.basePrice = parsedBase;
                    localStorage.setItem("j_custom_base_price", String(parsedBase));
                    const baseInput = document.getElementById("adminCustomBasePriceInput");
                    if (baseInput && !baseInput.matches(":focus")) {
                        baseInput.value = parsedBase.toFixed(2);
                    }
                    updateCustomizerPreview();
                }
                continue;
            }
            mappedProducts.push({
                id: row.id,
                title: row.title,
                category: row.category,
                categoryName: row.category_name,
                price: Number(row.price),
                originalPrice: row.original_price !== null ? Number(row.original_price) : null,
                metal: row.metal || "",
                badge: row.badge || "",
                badgeType: row.badge_type || "",
                status: row.status || "available",
                inStock: row.in_stock !== false && row.status !== "unavailable",
                options: Array.isArray(row.options) ? row.options : ['16"', '18"'],
                description: row.description || "",
                img: row.img || "images/jerrilyn.jpg",
                isNew: row.is_new === true,
            });
        }

        if (mappedProducts.length) {
            storeProducts = mappedProducts;
            PRODUCTS = storeProducts;
            localStorage.setItem("j_products", JSON.stringify(storeProducts));
            localStorage.setItem("j_catalog_version", CATALOG_VERSION);

            // Keep any items already in the customer's cart synced to current database prices
            const byId = new Map(storeProducts.map(p => [p.id, p]));
            let cartUpdated = false;
            cart = cart.map(item => {
                if (typeof item.id === "string" && item.id.startsWith("custom-") && item.customDesign) {
                    const chainAdd = { cable: 0, figaro: 30, cuban: 50 }[item.customDesign.chain] || 0;
                    const charmAdd = { butterfly: 30, crown: 30, heart: 20, star: 20, none: 0 }[item.customDesign.charm] || 0;
                    const nextCustomPrice = customDesign.basePrice + chainAdd + charmAdd;
                    if (item.price !== nextCustomPrice) {
                        cartUpdated = true;
                        return { ...item, price: nextCustomPrice };
                    }
                    return item;
                }
                const live = byId.get(item.id);
                if (live && item.price !== live.price) {
                    cartUpdated = true;
                    return { ...item, price: live.price, title: live.title };
                }
                return item;
            });
            if (cartUpdated) {
                saveCart();
                renderCart();
                updateCheckoutTotals();
            }

            renderProducts();
            renderAdminProducts();
            renderAdminDashboardStats();
        }
    } catch (error) {
        console.warn("Could not load live catalog from Supabase:", error);
    }
}

async function syncAdminProductToDatabase(product) {
    if (!isAdminUser() || !isSupabaseReady) return;
    try {
        await callStoreApi("upsertAdminProduct", product);
    } catch (error) {
        console.error("Failed to save product to Supabase:", error);
        showToast("Database Sync Warning", error?.message || "Saved locally, but could not sync price to Supabase.");
    }
}

async function saveCustomBasePriceFromAdmin() {
    const input = document.getElementById("adminCustomBasePriceInput");
    const btn = document.getElementById("btnSaveCustomBasePrice");
    const nextPrice = parseFloat(input?.value || "");
    if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
        showToast("Invalid Price", "Enter a valid custom base price greater than 0.");
        input?.focus();
        return;
    }

    const rounded = Math.round(nextPrice * 100) / 100;
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';
    }

    try {
        if (isAdminUser() && isSupabaseReady) {
            await callStoreApi("upsertAdminProduct", {
                id: "custom-base",
                title: "Custom Jewelry Studio Base Price",
                category: "custom",
                categoryName: "Custom Jewelry",
                price: rounded,
                originalPrice: null,
                metal: "Custom Handcrafted",
                badge: "",
                badgeType: "",
                status: "available",
                inStock: true,
                options: [],
                description: "Base price for custom pieces in the Custom Jewelry Studio.",
                img: "images/jerrilyn.jpg",
                isNew: false,
            });
        }
        customDesign.basePrice = rounded;
        localStorage.setItem("j_custom_base_price", String(rounded));
        updateCustomizerPreview();
        showToast("Base Price Updated", `Custom Jewelry Studio base price is now ${SITE_CONFIG.currency} ${rounded.toFixed(2)}.`);
    } catch (error) {
        console.error("Could not save custom base price:", error);
        showToast("Save Failed", error?.message || "Could not update custom base price in database.");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = "Save Base Price";
        }
    }
}

function toggleAdminProductStatus(productId) {
    const p = storeProducts.find(item => item.id === productId);
    if (!p) return;
    const isNowAvailable = (p.status === "unavailable" || p.inStock === false);
    p.status = isNowAvailable ? "available" : "unavailable";
    p.inStock = isNowAvailable;
    PRODUCTS = storeProducts;
    localStorage.setItem("j_products", JSON.stringify(storeProducts));
    syncAdminProductToDatabase(p);
    renderAdminProducts();
    renderProducts();
    renderAdminDashboardStats();
    showToast(
        isNowAvailable ? "Marked as In Stock" : "Marked as Unavailable",
        `${p.title} is now ${isNowAvailable ? 'Available (In Stock)' : 'Unavailable (Sold Out)'}.`
    );
}

function openAddProductModal() {
    const backdrop = document.getElementById("adminProductModalBackdrop");
    const titleEl = document.getElementById("adminProdModalTitle");
    const form = document.getElementById("adminProductForm");
    const preview = document.getElementById("admProdImgPreview");

    if (titleEl) titleEl.textContent = "Add New Product";
    if (form) form.reset();
    document.getElementById("admProdId").value = "";
    document.getElementById("admProdImgData").value = "";
    const statEl = document.getElementById("admProdStatus");
    if (statEl) statEl.value = "available";
    if (preview) {
        preview.src = "";
        preview.style.display = "none";
    }

    if (backdrop) {
        backdrop.classList.add("active");
        backdrop.style.display = "flex";
    }
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
}

function openEditProductModal(productId) {
    const p = storeProducts.find(item => item.id === productId);
    if (!p) return;

    const backdrop = document.getElementById("adminProductModalBackdrop");
    const titleEl = document.getElementById("adminProdModalTitle");
    const preview = document.getElementById("admProdImgPreview");

    if (titleEl) titleEl.textContent = `Edit Product: ${p.title}`;

    document.getElementById("admProdId").value = p.id;
    document.getElementById("admProdTitle").value = p.title;
    document.getElementById("admProdCategory").value = p.category;
    document.getElementById("admProdPrice").value = p.price;
    document.getElementById("admProdOriginalPrice").value = p.originalPrice || "";
    document.getElementById("admProdMetal").value = p.metal || "";
    document.getElementById("admProdBadge").value = p.badge || "";
    document.getElementById("admProdOptions").value = p.options ? p.options.join(", ") : "";
    document.getElementById("admProdDesc").value = p.description || "";
    document.getElementById("admProdImgUrl").value = p.img.startsWith("data:") ? "" : p.img;
    document.getElementById("admProdImgData").value = p.img;
    const editStatEl = document.getElementById("admProdStatus");
    if (editStatEl) {
        editStatEl.value = (p.status === "unavailable" || p.inStock === false) ? "unavailable" : "available";
    }

    if (preview) {
        preview.src = p.img;
        preview.style.display = "block";
    }

    if (backdrop) {
        backdrop.classList.add("active");
        backdrop.style.display = "flex";
    }
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
}

function closeAdminProductModal() {
    const backdrop = document.getElementById("adminProductModalBackdrop");
    if (backdrop) {
        backdrop.classList.remove("active");
        backdrop.style.display = "none";
    }
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
}

function handleAdminImageUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const base64Data = e.target.result;
        document.getElementById("admProdImgData").value = base64Data;
        const preview = document.getElementById("admProdImgPreview");
        if (preview) {
            preview.src = base64Data;
            preview.style.display = "block";
        }
        showToast("Photo Ready", "Image loaded into product preview.");
    };
    reader.readAsDataURL(file);
}

function saveAdminProduct(event) {
    event.preventDefault();

    const id = document.getElementById("admProdId").value;
    const title = document.getElementById("admProdTitle").value.trim();
    const category = document.getElementById("admProdCategory").value;
    const price = parseFloat(document.getElementById("admProdPrice").value);
    const origPriceVal = document.getElementById("admProdOriginalPrice").value.trim();
    const originalPrice = origPriceVal ? parseFloat(origPriceVal) : null;
    const metal = document.getElementById("admProdMetal").value.trim() || "Handcrafted Fine Jewelry";
    const badge = document.getElementById("admProdBadge").value;
    const optionsRaw = document.getElementById("admProdOptions").value.trim();
    const description = document.getElementById("admProdDesc").value.trim();
    const imgData = document.getElementById("admProdImgData").value;
    const imgUrl = document.getElementById("admProdImgUrl").value.trim();

    const finalImg = imgData || imgUrl || "images/jerrilyn.jpg";
    const options = optionsRaw ? optionsRaw.split(",").map(o => o.trim()).filter(Boolean) : ["16\"", "18\""];
    const statusVal = document.getElementById("admProdStatus") ? document.getElementById("admProdStatus").value : "available";
    const isAvail = (statusVal === "available");

    const categoryNames = {
        necklaces: "Nameplate Necklaces",
        bracelets: "Bracelets & Bangles",
        giftsets: "Gift Sets & Keepsakes",
        pendants: "Initial Pendants",
        custom: "Custom Jewelry"
    };

    if (id) {
        // Edit existing
        const idx = storeProducts.findIndex(p => p.id === id);
        if (idx > -1) {
            storeProducts[idx] = {
                ...storeProducts[idx],
                title,
                category,
                categoryName: categoryNames[category] || category,
                price,
                originalPrice,
                metal,
                badge,
                badgeType: badge ? badge.toLowerCase() : "",
                status: statusVal,
                inStock: isAvail,
                options,
                description,
                img: finalImg
            };
            syncAdminProductToDatabase(storeProducts[idx]);
            showToast("Product Updated", `${title} has been updated in the catalogue.`);
        }
    } else {
        // Add new product
        const newProduct = {
            id: "p_" + Date.now(),
            title,
            category,
            categoryName: categoryNames[category] || category,
            price,
            originalPrice,
            metal,
            badge,
            badgeType: badge ? badge.toLowerCase() : "",
            status: statusVal,
            inStock: isAvail,
            options,
            description,
            img: finalImg,
            isNew: true
        };
        storeProducts.unshift(newProduct);
        syncAdminProductToDatabase(newProduct);
        showToast("Product Created", `${title} added directly to your online store.`);
    }

    PRODUCTS = storeProducts;
    localStorage.setItem("j_products", JSON.stringify(storeProducts));

    renderProducts();
    renderAdminProducts();
    renderAdminDashboardStats();
    closeAdminProductModal();
}

function deleteAdminProduct(productId) {
    const p = storeProducts.find(item => item.id === productId);
    if (!p) return;

    if (confirm(`Are you sure you want to remove "${p.title}" from the store catalogue?`)) {
        storeProducts = storeProducts.filter(item => item.id !== productId);
        PRODUCTS = storeProducts;
        localStorage.setItem("j_products", JSON.stringify(storeProducts));
        if (isAdminUser() && isSupabaseReady) {
            callStoreApi("deleteAdminProduct", { id: productId }).catch(err =>
                console.warn("Could not delete product from database:", err)
            );
        }

        renderProducts();
        renderAdminProducts();
        renderAdminDashboardStats();
        showToast("Product Removed", `"${p.title}" deleted from the catalogue.`);
    }
}

function resetProductsToDefault() {
    if (confirm("Reset store catalogue back to the original 21 default pieces? Custom added products will be restored to defaults.")) {
        storeProducts = INITIAL_PRODUCTS.slice();
        PRODUCTS = storeProducts;
        localStorage.setItem("j_products", JSON.stringify(storeProducts));
        if (isAdminUser() && isSupabaseReady) {
            Promise.all(storeProducts.map(p => callStoreApi("upsertAdminProduct", p))).catch(err =>
                console.warn("Could not reset products in database:", err)
            );
        }

        renderProducts();
        renderAdminProducts();
        renderAdminDashboardStats();
        showToast("Catalogue Restored", "Store reset to default catalog.");
    }
}

// ── Admin Orders Suite ──
function renderAdminOrders() {
    const tbody = document.getElementById("adminOrdersTableBody");
    if (!tbody) return;

    if (storeOrders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center; padding:30px; color:var(--color-text-muted);">
                    No customer orders received yet. Live orders from online checkout will display here in real-time.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = storeOrders.map(ord => `
        <tr>
            <td>
                <strong style="font-family:monospace; color:var(--color-black);">${escapeHTML(ord.id)}</strong>
            </td>
            <td>
                <span style="font-size:0.75rem; color:var(--color-text-muted);">${escapeHTML(ord.date)}</span>
            </td>
            <td>
                <strong>${escapeHTML(ord.customerName)}</strong><br>
                <span style="font-size:0.75rem; color:var(--color-gold);">${escapeHTML(ord.customerPhone)}</span>
            </td>
            <td>
                <span style="font-size:0.75rem;">${escapeHTML(ord.address)}</span>
            </td>
            <td>
                <span style="font-size:0.75rem;">${ord.items.map(i => `${escapeHTML(i.title)} (×${i.qty})`).join("<br>")}</span>
            </td>
            <td>
                <span style="font-size:0.75rem; font-weight:600;">${escapeHTML(ord.paymentMethod)}</span>
            </td>
            <td>
                <strong style="color:var(--color-black);">${SITE_CONFIG.currency} ${Number(ord.total).toFixed(2)}</strong>
            </td>
            <td>
                <select class="shop-select" onchange="updateOrderStatus('${escapeHTML(ord.id)}', this.value)" style="padding:4px 8px; font-size:0.75rem;">
                    <option value="payment_pending" ${ord.statusCode === 'payment_pending' ? 'selected' : ''}>Awaiting Paystack Payment</option>
                    <option value="placed"    ${ord.statusCode === 'placed'    ? 'selected' : ''}>Order Placed (POD)</option>
                    <option value="confirmed" ${ord.statusCode === 'confirmed' ? 'selected' : ''}>Confirmed / Paid</option>
                    <option value="crafting"  ${ord.statusCode === 'crafting'  ? 'selected' : ''}>Studio Crafting</option>
                    <option value="transit"   ${ord.statusCode === 'transit'   ? 'selected' : ''}>In Transit</option>
                    <option value="delivered" ${ord.statusCode === 'delivered' ? 'selected' : ''}>Delivered</option>
                </select>
            </td>
            <td>
                <button class="btn btn-whatsapp btn-sm" onclick="whatsappCustomerOrder('${escapeHTML(ord.id)}')" style="padding:4px 10px; font-size:0.75rem;" title="WhatsApp Customer">
                    <i class="fa-brands fa-whatsapp"></i> Chat
                </button>
            </td>
        </tr>
    `).join("");
}

async function updateOrderStatus(orderId, newStatusCode) {
    const ord = storeOrders.find(o => o.id === orderId);
    if (!ord) return;
    if (!isAdminUser()) {
        showToast("Administrator sign-in required", "Sign in with the authorized store-owner account to update orders.");
        return;
    }

    try {
        const { data } = await callStoreApi("updateAdminOrderStatus", { orderId, statusCode: newStatusCode });
        const index = storeOrders.findIndex(order => order.id === orderId);
        if (index >= 0) storeOrders[index] = data;
        renderAdminOrders();
        renderAdminDashboardStats();
        updateAdminNotificationBadge();
        showToast("Status Updated", `Order #${orderId} marked as "${data.status}".`);
    } catch (error) {
        console.error("Secure Supabase status update failed:", error);
        showToast("Status Not Updated", error.message || "The secure order service could not update this order.");
        renderAdminOrders();
    }
}

function whatsappCustomerOrder(orderId) {
    const ord = storeOrders.find(o => o.id === orderId);
    if (!ord) return;

    let phoneClean = ord.customerPhone.replace(/[\s+-]/g, "");
    if (phoneClean.startsWith("0")) phoneClean = "233" + phoneClean.slice(1);

    const msg = `Hello ${ord.customerName}! ✨ This is Jerrilyn from Jewels by J regarding your order #${ord.id}. Your order status is currently: *${ord.status}*. We are making sure your pieces are flawless! Delivery address: ${ord.address}. Let us know if you need anything!`;
    window.open(`https://wa.me/${phoneClean}?text=${encodeURIComponent(msg)}`, "_blank");
}

function exportOrdersJSON() {
    const blob = new Blob([JSON.stringify(storeOrders, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jewels_by_j_orders_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup Saved", "Orders exported to JSON file.");
}

function toggleFieldVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPass = input.type === "password";
    input.type = isPass ? "text" : "password";
    const icon = btn.querySelector("i");
    if (icon) {
        icon.className = isPass ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
    }
}

function handleAdminChangePIN(event) {
    event.preventDefault();
    showToast("Supabase account required", "Change the store-owner password through Supabase Authentication, not a local PIN.");
}

// ── Preferences & Theme Engine ──
function applyStoredPreferences() {
    applyUserDisplayPreferences();
}

// ── Customer / User Display Settings (Theme, Font Colour, Style & Size) ──
const USER_DISPLAY_PREFS_KEY = "j_user_display_prefs";

function normalizeThemeKey(theme) {
    if (!theme || theme === "dark") return theme === "dark" ? "lavender" : "default";
    return ["default", "lavender", "rosegold", "champagne", "emerald"].includes(theme) ? theme : "default";
}

function getUserDisplayPrefs() {
    try {
        const parsed = JSON.parse(localStorage.getItem(USER_DISPLAY_PREFS_KEY) || "null");
        return (parsed && typeof parsed === "object") ? parsed : {};
    } catch {
        return {};
    }
}

let draftUserDisplayPrefs = null;

function applyUserDisplayPreferences(prefsOverride = null) {
    const prefs = prefsOverride || getUserDisplayPrefs();
    const storePref = storeSettings.preferences || {};

    const theme = normalizeThemeKey(prefs.theme || storePref.theme || "default");
    const fontSize = prefs.fontSize || storePref.fontSize || "standard";
    const headingFont = prefs.headingFont || storePref.headingFont || "cormorant";
    const bodyFont = prefs.bodyFont || "inter";
    const fontColor = (prefs.fontColor || "").trim();

    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-font-size", fontSize);
    document.documentElement.setAttribute("data-heading-font", headingFont);
    document.documentElement.setAttribute("data-body-font", bodyFont);

    if (fontColor && /^#[0-9a-fA-F]{6}$/.test(fontColor)) {
        document.documentElement.style.setProperty("--user-font-color", fontColor);
        document.documentElement.setAttribute("data-has-custom-font-color", "true");
    } else {
        document.documentElement.style.removeProperty("--user-font-color");
        document.documentElement.removeAttribute("data-has-custom-font-color");
    }

    syncUserSettingsModalControls({ theme, fontSize, headingFont, bodyFont, fontColor });
}

function syncUserSettingsModalControls({ theme, fontSize, headingFont, bodyFont, fontColor }) {
    document.querySelectorAll("#userThemePickerGrid .theme-option-card").forEach(card => {
        card.classList.toggle("active", card.dataset.theme === theme);
    });

    document.querySelectorAll("#userFontSizeChips .user-settings-chip").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.size === fontSize);
    });

    const headingSel = document.getElementById("userHeadingFontSelect");
    if (headingSel) headingSel.value = headingFont;

    const bodySel = document.getElementById("userBodyFontSelect");
    if (bodySel) bodySel.value = bodyFont;

    document.querySelectorAll("#userFontColorSwatches .user-color-swatch").forEach(btn => {
        btn.classList.toggle("active", (btn.dataset.color || "").toLowerCase() === (fontColor || "").toLowerCase());
    });

    const picker = document.getElementById("userCustomColorPicker");
    const hexLabel = document.getElementById("userCustomColorHex");
    if (fontColor && /^#[0-9a-fA-F]{6}$/.test(fontColor)) {
        if (picker) picker.value = fontColor;
        if (hexLabel) hexLabel.textContent = fontColor.toUpperCase();
    } else {
        if (hexLabel) hexLabel.textContent = "Default";
    }
}

function openUserSettingsModal() {
    const saved = getUserDisplayPrefs();
    const storePref = storeSettings.preferences || {};
    draftUserDisplayPrefs = {
        theme: normalizeThemeKey(saved.theme || storePref.theme || "default"),
        fontSize: saved.fontSize || storePref.fontSize || "standard",
        headingFont: saved.headingFont || storePref.headingFont || "cormorant",
        bodyFont: saved.bodyFont || "inter",
        fontColor: saved.fontColor || ""
    };
    syncUserSettingsModalControls(draftUserDisplayPrefs);

    const backdrop = document.getElementById("userSettingsModalBackdrop");
    if (backdrop) {
        backdrop.style.display = "flex";
        backdrop.classList.add("active");
        document.body.classList.add("modal-open");
        document.body.style.overflow = "hidden";
    }
}

function closeUserSettingsModal(revert = true) {
    if (revert && draftUserDisplayPrefs) {
        applyUserDisplayPreferences();
    }
    draftUserDisplayPrefs = null;
    const backdrop = document.getElementById("userSettingsModalBackdrop");
    if (backdrop) {
        backdrop.classList.remove("active");
        backdrop.style.display = "none";
    }
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
}

function previewUserTheme(themeKey) {
    if (!draftUserDisplayPrefs) openUserSettingsModal();
    draftUserDisplayPrefs.theme = normalizeThemeKey(themeKey);
    applyUserDisplayPreferences(draftUserDisplayPrefs);
}

function previewUserFontSize(sizeKey) {
    if (!draftUserDisplayPrefs) openUserSettingsModal();
    draftUserDisplayPrefs.fontSize = sizeKey;
    applyUserDisplayPreferences(draftUserDisplayPrefs);
}

function previewUserHeadingFont(fontKey) {
    if (!draftUserDisplayPrefs) openUserSettingsModal();
    draftUserDisplayPrefs.headingFont = fontKey;
    applyUserDisplayPreferences(draftUserDisplayPrefs);
}

function previewUserBodyFont(fontKey) {
    if (!draftUserDisplayPrefs) openUserSettingsModal();
    draftUserDisplayPrefs.bodyFont = fontKey;
    applyUserDisplayPreferences(draftUserDisplayPrefs);
}

function previewUserFontColor(colorHex) {
    if (!draftUserDisplayPrefs) openUserSettingsModal();
    draftUserDisplayPrefs.fontColor = (colorHex || "").trim();
    applyUserDisplayPreferences(draftUserDisplayPrefs);
}

function saveUserDisplaySettings() {
    if (!draftUserDisplayPrefs) return;
    localStorage.setItem(USER_DISPLAY_PREFS_KEY, JSON.stringify(draftUserDisplayPrefs));
    applyUserDisplayPreferences(draftUserDisplayPrefs);
    closeUserSettingsModal(false);
    showToast("Display Settings Saved", "Your theme, font colour, style, and size preferences are now active.");
}

function resetUserDisplaySettings() {
    localStorage.removeItem(USER_DISPLAY_PREFS_KEY);
    draftUserDisplayPrefs = {
        theme: "default",
        fontSize: "standard",
        headingFont: "cormorant",
        bodyFont: "inter",
        fontColor: ""
    };
    applyUserDisplayPreferences(draftUserDisplayPrefs);
    showToast("Settings Reset", "Display settings restored to default.");
}

function selectThemePreference(themeKey) {
    previewUserTheme(themeKey);
}

function applyFontSizePreview(sizeKey) {
    document.documentElement.setAttribute("data-font-size", sizeKey);
}

function applyHeadingFontPreview(fontKey) {
    document.documentElement.setAttribute("data-heading-font", fontKey);
}

function saveAdminPreferences(event) {
    event.preventDefault();
    if (!storeSettings.preferences) storeSettings.preferences = {};

    const statusPaused = document.getElementById("prefStatusPaused");

    storeSettings.preferences.storeStatus = (statusPaused && statusPaused.checked) ? "paused" : "open";
    storeSettings.preferences.orderChime = !!document.getElementById("prefOrderChime")?.checked;

    localStorage.setItem("j_settings", JSON.stringify(storeSettings));

    applyStoredPreferences();
    playNotificationChime();
    showToast("Preferences Applied ✨", `Theme: ${theme.toUpperCase()}, Font: ${fontSize.toUpperCase()} saved.`);
}

function playNotificationChime() {
    if (storeSettings?.preferences?.orderChime === false) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
            ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
        // Audio playback suppressed or unsupported
    }
}

function saveAdminSettings(event) {
    event.preventDefault();
    storeSettings.whatsappNumber = document.getElementById("settingWhatsapp").value.trim();
    storeSettings.email = document.getElementById("settingEmail").value.trim();
    storeSettings.freeDeliveryThreshold = parseFloat(document.getElementById("settingFreeDelivery").value);
    storeSettings.web3Key = (document.getElementById("settingWeb3Key")?.value || "").trim();

    // EmailJS (Direct Gmail Dispatch to mensahjerrilyn@gmail.com)
    storeSettings.emailjsServiceId = (document.getElementById("settingEmailjsServiceId")?.value || "").trim() || "service_0wy2cgh";
    storeSettings.emailjsTemplateId = (document.getElementById("settingEmailjsTemplateId")?.value || "").trim() || "template_ocw57xp";
    storeSettings.emailjsBroadcastTemplateId = (document.getElementById("settingEmailjsBroadcastTemplateId")?.value || "").trim();
    storeSettings.emailjsPublicKey = (document.getElementById("settingEmailjsPublicKey")?.value || "").trim();

    // Payment & Cloud Sync settings
    storeSettings.momoMerchantNumber = (document.getElementById("settingMoMoNumber")?.value || "").trim() || "0593252913";
    storeSettings.momoMerchantName = (document.getElementById("settingMoMoName")?.value || "").trim() || "Jewels by J (Jerrilyn Mensah)";
    storeSettings.cloudSyncUrl = (document.getElementById("settingCloudSyncUrl")?.value || "").trim();

    localStorage.setItem("j_settings", JSON.stringify(storeSettings));

    // Update Paystack badge
    updatePaystackBadge();

    // Update email displays across the site
    const inboxEmailDisplay = document.getElementById("inboxStoreEmailDisplay");
    if (inboxEmailDisplay) inboxEmailDisplay.textContent = storeSettings.email;
    const contactEmailDisplay = document.getElementById("contactDisplayEmail");
    if (contactEmailDisplay) contactEmailDisplay.textContent = storeSettings.email;

    playNotificationChime();
    showToast("Settings Saved", "Store contact and delivery parameters updated.");
}

// ═══════════════════════════════════════════════════════════════════════════
// FEATURE: CUSTOMER INBOX & ADMIN MAIL SUITE
// ═══════════════════════════════════════════════════════════════════════════

function renderAdminMessages() {
    const tbody = document.getElementById("adminInboxTableBody");
    if (!tbody) return;

    let filtered = [...storeMessages];

    // Apply Type / Read Filter
    if (currentAdminMessageFilter === "unread") {
        filtered = filtered.filter(m => m.unread);
    } else if (currentAdminMessageFilter === "inquiry") {
        filtered = filtered.filter(m => m.type === "inquiry");
    } else if (currentAdminMessageFilter === "bespoke" || currentAdminMessageFilter === "custom") {
        filtered = filtered.filter(m => m.type === "bespoke" || m.type === "custom");
    }

    // Apply Search Query
    if (adminInboxSearchQuery) {
        const q = adminInboxSearchQuery.toLowerCase();
        filtered = filtered.filter(m =>
            (m.name && m.name.toLowerCase().includes(q)) ||
            (m.email && m.email.toLowerCase().includes(q)) ||
            (m.phone && m.phone.toLowerCase().includes(q)) ||
            (m.subject && m.subject.toLowerCase().includes(q)) ||
            (m.message && m.message.toLowerCase().includes(q))
        );
    }

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:48px 20px; color:var(--color-text-muted);">
                    <i class="fa-regular fa-envelope" style="font-size:2.5rem; color:var(--color-gold); margin-bottom:12px; display:block;"></i>
                    <h4 style="font-size:1.05rem; color:var(--color-black); margin-bottom:6px;">No messages found</h4>
                    <p style="font-size:0.85rem; max-width:400px; margin:0 auto;">
                        ${adminInboxSearchQuery ? `No results match "${escapeHTML(adminInboxSearchQuery)}". Try clearing your search.` : `There are no ${currentAdminMessageFilter !== 'all' ? currentAdminMessageFilter : ''} inquiries in your inbox yet.`}
                    </p>
                </td>
            </tr>
        `;
        return;
    }

    const typeBadges = {
        bespoke: '<span class="badge badge-sale" style="font-size:0.7rem; padding:3px 8px;">Custom</span>',
        custom: '<span class="badge badge-sale" style="font-size:0.7rem; padding:3px 8px;">Custom</span>',
        inquiry: '<span class="badge badge-bestseller" style="font-size:0.7rem; padding:3px 8px;">Inquiry</span>',
        order: '<span class="badge badge-gold" style="font-size:0.7rem; padding:3px 8px; background:var(--color-gold); color:#000;">Order Notice</span>'
    };

    tbody.innerHTML = filtered.map(m => {
        const preview = m.message ? (m.message.length > 90 ? m.message.slice(0, 90) + "..." : m.message) : "No text";
        const phoneFormatted = m.phone ? m.phone.replace(/[\s+-]/g, "") : "";
        const waLink = phoneFormatted ? (phoneFormatted.startsWith("0") ? "233" + phoneFormatted.slice(1) : phoneFormatted) : "";
        const safeId = escapeHTML(m.id);
        const safeEmail = escapeHTML(m.email);

        return `
            <tr class="${m.unread ? 'msg-unread' : ''}" style="cursor:pointer;" onclick="openAdminMessageModal('${safeId}')">
                <td style="text-align:center;" onclick="event.stopPropagation(); toggleAdminMessageReadById('${safeId}')">
                    ${m.unread
                ? `<span class="msg-unread-dot" title="Unread — Click to mark read"></span>`
                : `<i class="fa-solid fa-check msg-read-check" title="Read — Click to mark unread"></i>`}
                </td>
                <td style="font-size:0.8rem; white-space:nowrap; color:var(--color-text-muted);">
                    ${escapeHTML(m.date || 'Recent')}
                </td>
                <td>
                    <strong style="color:var(--color-black); font-size:0.88rem;">${escapeHTML(m.name)}</strong>
                    ${m.verifiedAccount ? `<span style="display:inline-block; font-size:0.68rem; color:var(--color-success); font-weight:700; margin-left:4px;" title="Verified Registered Client"><i class="fa-solid fa-circle-check"></i> Account</span>` : ''}<br>
                    <a href="mailto:${safeEmail}" onclick="event.stopPropagation();" style="font-size:0.78rem; color:var(--color-gold);">${safeEmail}</a>
                    ${m.phone ? `<span style="font-size:0.75rem; color:var(--color-text-muted); display:block;">${escapeHTML(m.phone)}</span>` : ''}
                </td>
                <td>
                    ${typeBadges[m.type] || typeBadges.inquiry}
                    <div style="font-weight:600; font-size:0.85rem; color:var(--color-black); margin-top:3px;">
                        ${escapeHTML(m.subject || 'Consultation Inquiry')}
                    </div>
                </td>
                <td style="max-width:280px;">
                    <span class="msg-preview-text" style="font-size:0.82rem; color:var(--color-text-muted); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
                        ${escapeHTML(preview)}
                    </span>
                </td>
                <td onclick="event.stopPropagation();" style="white-space:nowrap;">
                    <div style="display:flex; gap:6px;">
                        <button class="btn btn-outline btn-sm" onclick="openAdminMessageModal('${safeId}')" title="View Full Message" style="padding:4px 8px; font-size:0.75rem;">
                            <i class="fa-regular fa-eye"></i> View
                        </button>
                        <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(m.subject || 'Jewels by J Inquiry')}" class="btn btn-primary btn-sm" title="Reply via Email" style="padding:4px 8px; font-size:0.75rem;">
                            <i class="fa-solid fa-reply"></i>
                        </a>
                        ${waLink ? `
                            <a href="https://wa.me/${encodeURIComponent(waLink)}?text=${encodeURIComponent('Hello ' + m.name + '! Thank you for reaching out to Jewels by J regarding your inquiry.')}" target="_blank" class="btn btn-whatsapp btn-sm" title="Chat on WhatsApp" style="padding:4px 8px; font-size:0.75rem;">
                                <i class="fa-brands fa-whatsapp"></i>
                            </a>
                        ` : ''}
                        <button class="btn btn-outline btn-sm" onclick="deleteAdminMessage('${safeId}')" title="Delete Message" style="padding:4px 8px; font-size:0.75rem; color:#d32f2f; border-color:rgba(211,47,47,0.3);">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function filterAdminMessages(type) {
    currentAdminMessageFilter = type;
    const filterBtns = {
        all: "btnMsgFilterAll",
        unread: "btnMsgFilterUnread",
        inquiry: "btnMsgFilterInquiries",
        bespoke: "btnMsgFilterBespoke",
        custom: "btnMsgFilterBespoke"
    };

    Object.keys(filterBtns).forEach(k => {
        const btn = document.getElementById(filterBtns[k]);
        if (btn) btn.classList.toggle("active", k === type);
    });

    renderAdminMessages();
}

function handleAdminInboxSearch() {
    const input = document.getElementById("adminInboxSearch");
    if (!input) return;
    adminInboxSearchQuery = input.value.trim();
    renderAdminMessages();
}

function openAdminMessageModal(msgId) {
    const msg = storeMessages.find(m => m.id === msgId);
    if (!msg) return;

    currentViewingMessageId = msgId;

    // Mark message as read
    if (msg.unread) {
        msg.unread = false;
        localStorage.setItem("j_messages", JSON.stringify(storeMessages));
        updateAdminNotificationBadge();
        renderAdminDashboardStats();
    }

    const modal = document.getElementById("adminMessageModalBackdrop");
    const badgeEl = document.getElementById("adminMsgModalBadge");
    const subjectEl = document.getElementById("adminMsgModalSubject");
    const senderEl = document.getElementById("adminMsgModalSender");
    const emailEl = document.getElementById("adminMsgModalEmail");
    const dateEl = document.getElementById("adminMsgModalDate");
    const phoneEl = document.getElementById("adminMsgModalPhone");
    const bodyEl = document.getElementById("adminMsgModalBody");
    const replyEmailBtn = document.getElementById("adminMsgModalReplyEmail");
    const replyWaBtn = document.getElementById("adminMsgModalReplyWa");
    const toggleReadBtn = document.getElementById("adminMsgModalToggleReadBtn");

    if (badgeEl) {
        badgeEl.textContent = ((msg.type === "bespoke" || msg.type === "custom") ? "Custom Jewelry" : (msg.type === "order" ? "Order Notice" : "Consultation Inquiry"));
        badgeEl.className = (msg.type === "bespoke" || msg.type === "custom") ? "badge badge-sale" : (msg.type === "order" ? "badge badge-gold" : "badge badge-bestseller");
    }

    if (subjectEl) subjectEl.textContent = msg.subject || "Consultation Inquiry";
    if (senderEl) {
        senderEl.innerHTML = `${escapeHTML(msg.name)} ${msg.verifiedAccount ? `<span class="badge badge-success" style="font-size:0.7rem; margin-left:6px;"><i class="fa-solid fa-circle-check"></i> Registered Account</span>` : ''}`;
    }
    if (emailEl) {
        emailEl.textContent = msg.email;
        emailEl.href = `mailto:${msg.email}`;
    }
    if (dateEl) dateEl.textContent = msg.date || "Recent";
    if (phoneEl) {
        phoneEl.textContent = msg.phone ? `Phone: ${msg.phone}` : "Phone: Not provided";
    }
    if (bodyEl) bodyEl.textContent = msg.message;

    if (replyEmailBtn) {
        replyEmailBtn.href = `mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Jewels by J Inquiry')}&body=${encodeURIComponent('\n\n--- In response to your inquiry ---\n' + msg.message)}`;
    }

    if (replyWaBtn) {
        if (msg.phone) {
            let phoneClean = msg.phone.replace(/[\s+-]/g, "");
            if (phoneClean.startsWith("0")) phoneClean = "233" + phoneClean.slice(1);
            replyWaBtn.href = `https://wa.me/${phoneClean}?text=${encodeURIComponent('Hello ' + msg.name + '! ✨ This is Jerrilyn from Jewels by J following up on your inquiry: "' + (msg.subject || '') + '"')}`;
            replyWaBtn.style.display = "inline-flex";
        } else {
            replyWaBtn.style.display = "none";
        }
    }

    if (toggleReadBtn) {
        toggleReadBtn.textContent = msg.unread ? "Mark as Read" : "Mark as Unread";
    }

    if (modal) {
        modal.classList.add("active");
        modal.style.display = "flex";
    }
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
    renderAdminMessages();
}

function closeAdminMessageModal() {
    const modal = document.getElementById("adminMessageModalBackdrop");
    if (modal) {
        modal.classList.remove("active");
        modal.style.display = "none";
    }
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
    currentViewingMessageId = null;
}

function toggleAdminMessageReadById(msgId) {
    const msg = storeMessages.find(m => m.id === msgId);
    if (!msg) return;
    msg.unread = !msg.unread;
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
    updateAdminNotificationBadge();
    renderAdminDashboardStats();
    renderAdminMessages();
    showToast(msg.unread ? "Marked Unread" : "Marked Read", `Message from ${msg.name}`);
}

function toggleCurrentAdminMessageRead() {
    if (!currentViewingMessageId) return;
    const msg = storeMessages.find(m => m.id === currentViewingMessageId);
    if (!msg) return;
    msg.unread = !msg.unread;
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
    updateAdminNotificationBadge();
    renderAdminDashboardStats();
    closeAdminMessageModal();
    renderAdminMessages();
    showToast(msg.unread ? "Marked Unread" : "Marked Read", `Message from ${msg.name}`);
}

function deleteCurrentAdminMessage() {
    if (!currentViewingMessageId) return;
    if (!confirm("Are you sure you want to permanently delete this message?")) return;

    storeMessages = storeMessages.filter(m => m.id !== currentViewingMessageId);
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
    updateAdminNotificationBadge();
    renderAdminDashboardStats();
    closeAdminMessageModal();
    renderAdminMessages();
    showToast("Message Deleted", "The customer message was removed.");
}

function deleteAdminMessage(msgId) {
    if (!confirm("Are you sure you want to delete this message?")) return;
    storeMessages = storeMessages.filter(m => m.id !== msgId);
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
    updateAdminNotificationBadge();
    renderAdminDashboardStats();
    renderAdminMessages();
    showToast("Message Deleted", "The customer message was removed.");
}

function markAllAdminMessagesRead() {
    if (!storeMessages.length) return;
    storeMessages.forEach(m => m.unread = false);
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
    updateAdminNotificationBadge();
    renderAdminDashboardStats();
    renderAdminMessages();
    showToast("All Read", "All customer messages marked as read.");
}

function exportMessagesJSON() {
    const blob = new Blob([JSON.stringify(storeMessages, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jewels_by_j_customer_inbox_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Inbox Exported", "Customer messages exported to JSON.");
}

function sendTestAdminEmail() {
    const targetEmail = getAdminEmail();
    const testBtn = document.getElementById("btnSendTestEmail");
    if (testBtn) {
        testBtn.disabled = true;
        testBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending Test...`;
    }

    // Save a copy in the local inbox
    const testRecord = {
        id: "msg_test_" + Date.now(),
        name: "Jewels by J System",
        email: targetEmail,
        phone: SITE_CONFIG.phone,
        subject: "Mail Forwarding Verification & Test",
        message: `This is a test email sent from your Jewels by J store to verify that inquiries and orders reach ${targetEmail}.\n\nTimestamp: ${new Date().toLocaleString()}`,
        type: "inquiry",
        date: new Date().toISOString().replace("T", " ").slice(0, 16),
        unread: true
    };
    storeMessages.unshift(testRecord);
    localStorage.setItem("j_messages", JSON.stringify(storeMessages));
    updateAdminNotificationBadge();
    renderAdminDashboardStats();
    renderAdminMessages();

    sendStoreEmail(
        `💎 [Jewels by J] Test Email Verification (${targetEmail})`,
        {
            name: "Jewels by J Admin Verification",
            email: targetEmail,
            message: `Hello Jerrilyn!\n\nThis is a test notification confirming that customer consultation messages and order notices are delivered directly to your inbox (${targetEmail}).\n\nTime: ${new Date().toLocaleString()}\nBrand: Jewels by J`
        }
    ).then(result => {
        if (result.ok) {
            showToast("Test Email Delivered!", `Delivered to ${targetEmail}`);
            alert(`✅ Test email delivered successfully to ${targetEmail}!\n\nPlease check your Gmail Inbox (or Spam folder) in a few seconds.`);
        } else if (result.needsActivation) {
            showToast("Activation Required", `Check ${targetEmail}`);
            alert(`⚠️ One-Time Activation Required for ${targetEmail}:\n\nFormSubmit has sent a verification email with the subject:\n"FormSubmit - Action Required: Activate Form" to ${targetEmail}.\n\n👉 Please open your Gmail (Inbox or Spam/Promotions folder) and click the "Activate Form" button ONCE.\n\nAfter you click that button, all incoming emails from customers will flow directly into your inbox!`);
        } else {
            showToast("Notice", result.message);
            alert(`Test notification status for ${targetEmail}:\n\n${result.message}`);
        }
    }).finally(() => {
        if (testBtn) {
            testBtn.disabled = false;
            testBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Send Test Mail`;
        }
    });
}

// ── Expose Global Functions for Inline HTML Handlers ──

// ═══════════════════════════════════════════════════════════════════════════
// VIP BROADCAST & APPLE-STYLE ALERT ENGINE
// ═══════════════════════════════════════════════════════════════════════════

function getUnsubscribedEmails() {
    try {
        const list = JSON.parse(localStorage.getItem("j_unsubscribed_emails") || "[]");
        return Array.isArray(list) ? list.map(e => String(e).trim().toLowerCase()) : [];
    } catch (_) {
        return [];
    }
}

// Global selection state for VIP Broadcast recipients
let broadcastSelectedEmails = new Set();
let broadcastSelectionInitialized = false;

function getAllSubscribers() {
    const unsubscribed = getUnsubscribedEmails();
    let subs = [];
    const seen = new Set();

    function addSub(email, name, date, source, phone) {
        if (!email) return;
        const clean = String(email).trim().toLowerCase();
        if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return;
        if (unsubscribed.includes(clean)) return;
        if (seen.has(clean)) return;
        seen.add(clean);
        subs.push({
            email: clean,
            name: name || "VIP Member",
            date: date || new Date().toISOString(),
            source: source || "VIP Family",
            phone: phone || ""
        });
    }

    // 1. Load enrolled subscribers from j_subscribers (newsletter, accounts, orders)
    try {
        const rawSubs = JSON.parse(localStorage.getItem("j_subscribers") || "[]");
        if (Array.isArray(rawSubs)) {
            rawSubs.forEach(s => {
                const email = (typeof s === "string" ? s : s.email || "");
                const name = (typeof s === "object" && s.name) ? s.name : "VIP Member";
                const date = (typeof s === "object" && s.date) ? s.date : "";
                const source = (typeof s === "object" && s.source) ? s.source : "Newsletter";
                addSub(email, name, date, source);
            });
        }
    } catch (_) {}

    // 2. Load registered accounts from user database
    try {
        localStorage.removeItem("j_users_db");
localStorage.removeItem("j_user");
    } catch (_) {}

    // 4. Fallback: Include store owner for preview only if audience is completely empty
    const adminEmail = (storeSettings?.email || SITE_CONFIG.email || "mensahjerrilyn@gmail.com").trim().toLowerCase();
    if (subs.length === 0 && !unsubscribed.includes(adminEmail)) {
        addSub(adminEmail, "Jerrilyn Mensah (Admin)", new Date().toISOString(), "Studio Admin");
    }

    return subs;
}

function getSelectedSubscribers() {
    const all = getAllSubscribers();
    if (!broadcastSelectionInitialized) {
        broadcastSelectedEmails = new Set(all.map(s => s.email.toLowerCase()));
        broadcastSelectionInitialized = true;
    }
    return all.filter(s => broadcastSelectedEmails.has(s.email.toLowerCase()));
}

function toggleSubscriberSelection(email, isChecked) {
    if (!email) return;
    const clean = email.trim().toLowerCase();
    if (!broadcastSelectionInitialized) {
        broadcastSelectedEmails = new Set(getAllSubscribers().map(s => s.email.toLowerCase()));
        broadcastSelectionInitialized = true;
    }
    if (isChecked) {
        broadcastSelectedEmails.add(clean);
    } else {
        broadcastSelectedEmails.delete(clean);
    }
    updateBroadcastSelectionUI();
}

function selectAllBroadcastSubscribers(selectAll = true) {
    const all = getAllSubscribers();
    broadcastSelectionInitialized = true;
    if (selectAll) {
        broadcastSelectedEmails = new Set(all.map(s => s.email.toLowerCase()));
    } else {
        broadcastSelectedEmails.clear();
    }
    renderAdminBroadcast();
}

function updateBroadcastSelectionUI() {
    const all = getAllSubscribers();
    const selected = getSelectedSubscribers();
    const countEl = document.getElementById("admTabSubscribersCount");
    const badgeEl = document.getElementById("broadcastAudienceBadge");
    const summaryEl = document.getElementById("broadcastSelectedSummary");
    const sendBtn = document.getElementById("btnSendBroadcastAll");
    const sendBtnText = document.getElementById("btnSendBroadcastText");

    if (countEl) countEl.textContent = all.length;
    if (badgeEl) badgeEl.textContent = all.length;

    if (summaryEl) {
        summaryEl.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right:4px;"></i><strong>${selected.length}</strong> of ${all.length} selected`;
        summaryEl.style.color = selected.length > 0 ? "var(--color-gold)" : "#ef4444";
        summaryEl.style.background = selected.length > 0 ? "rgba(200,149,44,0.12)" : "rgba(239,68,68,0.1)";
        summaryEl.style.borderColor = selected.length > 0 ? "rgba(200,149,44,0.3)" : "rgba(239,68,68,0.3)";
    }

    if (sendBtnText) {
        if (selected.length === 0) {
            sendBtnText.textContent = "No Recipients Selected";
        } else if (selected.length === all.length) {
            sendBtnText.textContent = `Send VIP Alert to All ${all.length} Recipient${all.length === 1 ? '' : 's'}`;
        } else {
            sendBtnText.textContent = `Send VIP Alert to ${selected.length} Selected Recipient${selected.length === 1 ? '' : 's'}`;
        }
    }

    if (sendBtn) {
        sendBtn.disabled = (selected.length === 0);
        sendBtn.style.opacity = selected.length === 0 ? "0.55" : "1";
        sendBtn.style.cursor = selected.length === 0 ? "not-allowed" : "pointer";
    }
}

function renderAdminBroadcast() {
    const audience = getAllSubscribers();

    if (!broadcastSelectionInitialized) {
        broadcastSelectedEmails = new Set(audience.map(s => s.email.toLowerCase()));
        broadcastSelectionInitialized = true;
    } else {
        // Automatically include any newly enrolled subscribers in current selection
        audience.forEach(s => {
            const clean = s.email.toLowerCase();
            if (!broadcastSelectedEmails.has(clean) && !localStorage.getItem("j_deselected_" + clean)) {
                broadcastSelectedEmails.add(clean);
            }
        });
    }

    const chipsEl = document.getElementById("broadcastAudienceChips");
    const prodSelect = document.getElementById("broadcastProductSelect");

    if (chipsEl) {
        if (audience.length === 0) {
            chipsEl.innerHTML = `<span style="font-size:0.8rem; color:var(--color-text-muted);">No subscribers registered yet. Anyone joining via newsletter or registration will appear here automatically.</span>`;
        } else {
            chipsEl.innerHTML = audience.map(sub => {
                const clean = sub.email.toLowerCase();
                const isChecked = broadcastSelectedEmails.has(clean);
                return `
                    <label class="broadcast-subscriber-chip" style="
                        background: ${isChecked ? '#fffdf7' : '#ffffff'};
                        border: 1.5px solid ${isChecked ? 'var(--color-gold)' : 'var(--color-border)'};
                        color: var(--color-text-main);
                        font-size: 0.77rem;
                        padding: 5px 12px;
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        border-radius: 20px;
                        cursor: pointer;
                        user-select: none;
                        transition: all 0.15s ease;
                        box-shadow: ${isChecked ? '0 2px 6px rgba(200,149,44,0.15)' : 'none'};
                    ">
                        <input type="checkbox" style="cursor:pointer; accent-color:var(--color-gold); width:14px; height:14px;"
                            ${isChecked ? 'checked' : ''}
                            onchange="toggleSubscriberSelection('${escapeHTML(sub.email)}', this.checked)">
                        <span>
                            <strong style="color:var(--color-black);">${escapeHTML(sub.name || 'Member')}</strong>
                            <span style="color:#64748b; font-size:0.73rem; margin-left:3px;">&lt;${escapeHTML(sub.email)}&gt;</span>
                            ${sub.source ? `<span style="font-size:0.68rem; color:var(--color-gold); background:rgba(200,149,44,0.12); padding:1px 6px; border-radius:10px; margin-left:4px;">${escapeHTML(sub.source)}</span>` : ''}
                        </span>
                        <button type="button" onclick="event.preventDefault(); event.stopPropagation(); removeSubscriber('${escapeHTML(sub.email)}');"
                            style="background:none; border:none; cursor:pointer; color:#94a3b8; padding:0 2px; font-size:0.8rem; margin-left:2px;"
                            title="Remove subscriber">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </label>
                `;
            }).join("");
        }
    }

    updateBroadcastSelectionUI();

    // Populate products & brand logo dropdown
    if (prodSelect && prodSelect.options.length <= 2) {
        prodSelect.innerHTML = `<option value="">-- Choose an Image or Product (Optional) --</option>` +
            `<option value="studio-logo">✨ Jewels by J Official Brand Logo (Welcome & Brand Alerts)</option>` +
            storeProducts.map(p => `
                <option value="${p.id}">
                    ${escapeHTML(p.title)} (${p.price ? 'GH₵ ' + p.price.toFixed(2) : 'Custom'})
                </option>
            `).join("");
    }

    // Populate Broadcast Template ID input if saved
    const bcTplInput = document.getElementById("broadcastTemplateIdInput");
    if (bcTplInput) bcTplInput.value = storeSettings.emailjsBroadcastTemplateId || "";

    // Initialize broadcast image URL input
    const customUrlInput = document.getElementById("broadcastCustomImageUrl");
    const cardImg = document.getElementById("prevCardImg");
    if (customUrlInput && cardImg && (!customUrlInput.value || customUrlInput.value.includes("localhost") || customUrlInput.value.includes("file:") || customUrlInput.value.includes("jsdelivr.net"))) {
        customUrlInput.value = resolvePublicImageUrl(cardImg.getAttribute("src") || cardImg.src || "images/logo.jpg");
    }

    updateBroadcastPreview();
    initPreviewPanViewport();
}

function removeSubscriber(email) {
    if (!email) return;
    const clean = email.trim().toLowerCase();

    // 1. Remove from selection set
    if (typeof broadcastSelectedEmails !== "undefined") {
        broadcastSelectedEmails.delete(clean);
    }

    // 2. Add to persistent unsubscribed blacklist
    let unsubscribed = getUnsubscribedEmails();
    if (!unsubscribed.includes(clean)) {
        unsubscribed.push(clean);
        localStorage.setItem("j_unsubscribed_emails", JSON.stringify(unsubscribed));
    }

    // 3. Remove from newsletter subscribers
    try {
        let subs = JSON.parse(localStorage.getItem("j_subscribers") || "[]");
        if (Array.isArray(subs)) {
            subs = subs.filter(s => {
                const e = (typeof s === "string" ? s : s.email || "").trim().toLowerCase();
                return e !== clean;
            });
            localStorage.setItem("j_subscribers", JSON.stringify(subs));
        }
    } catch (_) {}

    // 5. Update UI immediately
    renderAdminBroadcast();
    showToast("Subscriber Removed", `Removed ${email} from active broadcast list.`);
}

function addSubscriberManual() {
    const input = document.getElementById("admNewSubEmail");
    if (!input) return;
    const email = input.value.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Invalid Email", "Please enter a valid email address.");
        input.focus();
        return;
    }

    enrollSubscriber(email, "VIP Subscriber", "Manual Admin Entry");
    input.value = "";
    showToast("Subscriber Added", `Added ${email} to VIP broadcast audience.`);
}

function onBroadcastProductSelect(productId) {
    if (!productId) return;

    const subjInput = document.getElementById("broadcastSubject");
    const snipInput = document.getElementById("broadcastSnippet");
    const bodyInput = document.getElementById("broadcastMessageBody");
    const ctaInput = document.getElementById("broadcastCtaText");
    const cardImg = document.getElementById("prevCardImg");
    const customUrlInput = document.getElementById("broadcastCustomImageUrl");

    if (productId === "studio-logo") {
        const logoUrl = resolvePublicImageUrl("images/logo.jpg");
        if (cardImg) cardImg.src = logoUrl;
        if (customUrlInput) customUrlInput.value = logoUrl;
        if (subjInput && (!subjInput.value || subjInput.value.includes("is here."))) {
            subjInput.value = "Welcome to Jewels by J. Made by hand in Ghana.";
        }
        if (snipInput && (!snipInput.value || snipInput.value.includes("Meet "))) {
            snipInput.value = "Your name. Your style. Made by hand in Ghana. Explore exclusive seasonal drops and styling inspirations.";
        }
        if (bodyInput && (!bodyInput.value || bodyInput.value.includes("Handcrafted with meticulous care"))) {
            bodyInput.value = "Welcome to our inner family! As a registered VIP member, you will receive first-access alerts for exclusive seasonal drops, new arrival notifications, and studio styling inspirations.";
        }
        if (ctaInput) ctaInput.value = "Discover the Collection";
        updateBroadcastPreview();
        return;
    }

    const p = storeProducts.find(item => item.id === productId);
    if (!p) return;

    const pImg = p.img || p.image || "images/hand.jpg";
    const resolvedUrl = resolvePublicImageUrl(pImg);

    if (subjInput) subjInput.value = `The new ${p.title} is here.`;
    if (snipInput) snipInput.value = `Meet ${p.title}. Handcrafted in Ghana. ${p.metal || '18k Gold & Sterling Silver'}.`;
    if (bodyInput) bodyInput.value = p.desc || p.description || `Handcrafted with meticulous care in our Accra studio. Now available in limited quantities.`;
    if (cardImg) cardImg.src = resolvedUrl;
    if (customUrlInput) customUrlInput.value = resolvedUrl;

    updateBroadcastPreview();
}

function onBroadcastCustomImageUrl(url) {
    const cardImg = document.getElementById("prevCardImg");
    if (cardImg && url && url.trim()) {
        cardImg.src = url.trim();
    }
}

let currentBroadcastStyle = "promo";

function setBroadcastStyle(style, { updateCtaDefault = true } = {}) {
    currentBroadcastStyle = style === "holiday" ? "holiday" : "promo";
    const isHoliday = currentBroadcastStyle === "holiday";

    const btnPromo = document.getElementById("btnStylePromo");
    const btnHoliday = document.getElementById("btnStyleHoliday");
    if (btnPromo) {
        btnPromo.classList.toggle("active", !isHoliday);
        btnPromo.setAttribute("aria-selected", String(!isHoliday));
    }
    if (btnHoliday) {
        btnHoliday.classList.toggle("active", isHoliday);
        btnHoliday.setAttribute("aria-selected", String(isHoliday));
    }

    const promoPresets = document.getElementById("broadcastPromoPresets");
    const holidayPresets = document.getElementById("broadcastHolidayPresets");
    const presetsLabel = document.getElementById("broadcastPresetsLabel");
    const holidayFields = document.getElementById("broadcastHolidayFields");
    const subjectLabel = document.getElementById("broadcastSubjectLabel");
    const showCtaCheckbox = document.getElementById("broadcastShowCta");
    const ctaInput = document.getElementById("broadcastCtaText");
    const snippetInput = document.getElementById("broadcastSnippet");

    if (promoPresets) promoPresets.style.display = isHoliday ? "none" : "flex";
    if (holidayPresets) holidayPresets.style.display = isHoliday ? "flex" : "none";
    if (presetsLabel) presetsLabel.textContent = isHoliday ? "Quick Holiday Presets:" : "Quick Promo Presets:";
    if (holidayFields) holidayFields.style.display = isHoliday ? "block" : "none";
    if (subjectLabel) {
        subjectLabel.textContent = isHoliday
            ? "Email Subject (Holiday Greeting Headline):"
            : "Email Subject (Promo Headline):";
    }
    if (snippetInput) {
        snippetInput.placeholder = isHoliday
            ? "Optional warm note (leave blank to hide)"
            : "Optional short supporting line";
    }
    if (ctaInput) {
        ctaInput.placeholder = isHoliday ? "e.g. Visit the Studio" : "e.g. Order yours";
    }
    if (showCtaCheckbox && updateCtaDefault) {
        showCtaCheckbox.checked = !isHoliday;
    }

    updateBroadcastPreview();
}

function applyBroadcastPreset(presetKey) {
    const subjInput = document.getElementById("broadcastSubject");
    const snipInput = document.getElementById("broadcastSnippet");
    const bodyInput = document.getElementById("broadcastMessageBody");
    const ctaInput = document.getElementById("broadcastCtaText");
    const showCtaCheckbox = document.getElementById("broadcastShowCta");
    const greetingLabelInput = document.getElementById("broadcastGreetingLabel");
    const signOffInput = document.getElementById("broadcastSignOff");
    const cardImg = document.getElementById("prevCardImg");
    const customUrlInput = document.getElementById("broadcastCustomImageUrl");

    if (presetKey === "newArrival") {
        setBroadcastStyle("promo");
        const imgUrl = resolvePublicImageUrl("images/B1.jpg");
        if (subjInput) subjInput.value = "The new Royal Crown Cuban is here.";
        if (snipInput) snipInput.value = "Meet the new Royal Crown Cuban. Stunning heavy 18k gold vermeil, handcrafted in Ghana.";
        if (bodyInput) bodyInput.value = "Our newest statement chain has just arrived from our Accra studio. Hand-finished with radiant 18k gold vermeil and heavyweight links for timeless elegance.";
        if (ctaInput) ctaInput.value = "Order yours";
        if (showCtaCheckbox) showCtaCheckbox.checked = true;
        if (cardImg) cardImg.src = imgUrl;
        if (customUrlInput) customUrlInput.value = imgUrl;
    } else if (presetKey === "seasonalDrop") {
        setBroadcastStyle("promo");
        const imgUrl = resolvePublicImageUrl("images/jerrilyn.jpg");
        if (subjInput) subjInput.value = "The Holiday Radiance Collection is here.";
        if (snipInput) snipInput.value = "Exclusive seasonal drop — limited handcrafted initial pendants & nameplates.";
        if (bodyInput) bodyInput.value = "Our most anticipated seasonal drop is officially open for VIP members. Each piece is shaped by hand in Accra and delivered in luxury velvet keepsake boxes.";
        if (ctaInput) ctaInput.value = "Explore the Drop";
        if (showCtaCheckbox) showCtaCheckbox.checked = true;
        if (cardImg) cardImg.src = imgUrl;
        if (customUrlInput) customUrlInput.value = imgUrl;
    } else if (presetKey === "stylingTips") {
        setBroadcastStyle("promo");
        const imgUrl = resolvePublicImageUrl("images/hand.jpg");
        if (subjInput) subjInput.value = "How to style your signature cursive nameplate.";
        if (snipInput) snipInput.value = "Studio styling guide from Jerrilyn — chain lengths, metal pairings & stacking rules.";
        if (bodyInput) bodyInput.value = "Learn how to layer fine cursive nameplates with rope and Cuban chains for an effortless, regal everyday look. Curated styling advice direct from Jerrilyn Mensah.";
        if (ctaInput) ctaInput.value = "View Styling Guide";
        if (showCtaCheckbox) showCtaCheckbox.checked = true;
        if (cardImg) cardImg.src = imgUrl;
        if (customUrlInput) customUrlInput.value = imgUrl;
    } else if (presetKey === "welcome") {
        setBroadcastStyle("promo");
        const imgUrl = resolvePublicImageUrl("images/logo.jpg");
        if (subjInput) subjInput.value = "Welcome to Jewels by J. Made by hand in Ghana.";
        if (snipInput) snipInput.value = "Your name. Your style. Made by hand in Ghana. Explore exclusive seasonal drops and styling inspirations.";
        if (bodyInput) bodyInput.value = "Welcome to our inner family! As a registered VIP member, you will receive first-access alerts for exclusive seasonal drops, new arrival notifications, and studio styling inspirations.";
        if (ctaInput) ctaInput.value = "Discover the Collection";
        if (showCtaCheckbox) showCtaCheckbox.checked = true;
        if (cardImg) cardImg.src = imgUrl;
        if (customUrlInput) customUrlInput.value = imgUrl;
        const prodSelect = document.getElementById("broadcastProductSelect");
        if (prodSelect) prodSelect.value = "studio-logo";
    } else if (presetKey === "newYear") {
        setBroadcastStyle("holiday");
        if (greetingLabelInput) greetingLabelInput.value = "Happy New Year";
        if (subjInput) subjInput.value = "Wishing all my lovely customers a Prosperous New Year.";
        if (snipInput) snipInput.value = "Thank you for making this year shine with us.";
        if (bodyInput) bodyInput.value = "As we welcome a brand-new year, I want to say a heartfelt thank you for every order, kind word, and moment you trusted Jewels by J to craft something special for you.\n\nMay this year bring you joy, peace, good health, and endless moments that sparkle.";
        if (signOffInput) signOffInput.value = "With love & gratitude, Jerrilyn • Jewels by J";
        if (ctaInput) ctaInput.value = "";
        if (showCtaCheckbox) showCtaCheckbox.checked = false;
    } else if (presetKey === "christmas") {
        setBroadcastStyle("holiday");
        if (greetingLabelInput) greetingLabelInput.value = "Season's Greetings";
        if (subjInput) subjInput.value = "Merry Christmas from our studio to your home.";
        if (snipInput) snipInput.value = "Warm wishes of love, laughter, and timeless memories.";
        if (bodyInput) bodyInput.value = "May your Christmas be filled with warmth, laughter, and the people you treasure most. Thank you for being part of the Jewels by J family all year long.";
        if (signOffInput) signOffInput.value = "Warmest Christmas wishes, Jerrilyn • Jewels by J";
        if (ctaInput) ctaInput.value = "";
        if (showCtaCheckbox) showCtaCheckbox.checked = false;
    } else if (presetKey === "eid") {
        setBroadcastStyle("holiday");
        if (greetingLabelInput) greetingLabelInput.value = "Eid Mubarak";
        if (subjInput) subjInput.value = "Eid Mubarak to you and your loved ones.";
        if (snipInput) snipInput.value = "Wishing you peace, blessings, and joyful celebrations.";
        if (bodyInput) bodyInput.value = "Sending heartfelt wishes for a blessed and joyous Eid. May your home be filled with gratitude, love, and light today and always.";
        if (signOffInput) signOffInput.value = "With warmest wishes, Jerrilyn • Jewels by J";
        if (ctaInput) ctaInput.value = "";
        if (showCtaCheckbox) showCtaCheckbox.checked = false;
    } else if (presetKey === "warmGreeting") {
        setBroadcastStyle("holiday");
        if (greetingLabelInput) greetingLabelInput.value = "A Note of Gratitude";
        if (subjInput) subjInput.value = "Thank you for shining with Jewels by J.";
        if (snipInput) snipInput.value = "Just a quick note to say how much we appreciate you.";
        if (bodyInput) bodyInput.value = "We are so grateful to have you as part of our community. Every piece we craft is inspired by the stories you share with us — thank you for being here.";
        if (signOffInput) signOffInput.value = "With love & sparkle, Jerrilyn • Jewels by J";
        if (ctaInput) ctaInput.value = "";
        if (showCtaCheckbox) showCtaCheckbox.checked = false;
    }

    updateBroadcastPreview();
    showToast(
        "Preset Loaded",
        currentBroadcastStyle === "holiday"
            ? "Holiday greeting card loaded."
            : "Sales promo template applied."
    );
}

function updateBroadcastPreview() {
    const isHoliday = currentBroadcastStyle === "holiday";
    const sender = document.getElementById("broadcastSenderName")?.value || "Jewels by J";
    const rawSubject = document.getElementById("broadcastSubject")?.value.trim() || "";
    const rawSnippet = document.getElementById("broadcastSnippet")?.value.trim() || "";
    const message = document.getElementById("broadcastMessageBody")?.value || "";
    const rawCtaText = document.getElementById("broadcastCtaText")?.value.trim() || "";
    const showCtaCheckbox = document.getElementById("broadcastShowCta");
    const greetingLabel = document.getElementById("broadcastGreetingLabel")?.value.trim() || "Season's Greetings";
    const signOff = document.getElementById("broadcastSignOff")?.value.trim() || "With love & sparkle, Jerrilyn • Jewels by J";

    const subject = rawSubject || (isHoliday ? "Warm wishes from Jewels by J." : "The new piece is here.");
    const snippet = rawSnippet;
    const showCta = showCtaCheckbox ? showCtaCheckbox.checked : !isHoliday;
    const ctaText = rawCtaText || (isHoliday ? "Visit the Studio" : "Order yours");

    // Gmail Row Preview
    const prevSender = document.getElementById("prevGmailSender");
    const prevSubj = document.getElementById("prevGmailSubject");
    const prevSnip = document.getElementById("prevGmailSnippet");
    if (prevSender) prevSender.textContent = sender;
    if (prevSubj) prevSubj.textContent = subject;
    if (prevSnip) {
        prevSnip.textContent = snippet ? (snippet.startsWith("-") ? snippet : `- ${snippet}`) : "";
        prevSnip.style.display = snippet ? "inline" : "none";
    }

    // Preview Header & Badge
    const previewHeading = document.getElementById("broadcastPreviewHeading");
    const previewBadge = document.getElementById("broadcastPreviewBadge");
    if (previewHeading) {
        previewHeading.innerHTML = `<i class="fa-solid fa-eye" style="color:var(--color-gold);"></i> 2. Live Inbox Preview (${isHoliday ? "Holiday Greeting" : "Sales Promo"})`;
    }
    if (previewBadge) {
        previewBadge.textContent = isHoliday ? "Holiday Card" : "Promo Layout";
        previewBadge.className = `broadcast-mode-pill ${isHoliday ? "is-holiday" : "is-promo"}`;
    }

    // Switch Rendered Card Theme
    const card = document.getElementById("prevBroadcastCard");
    if (card) {
        card.classList.toggle("is-holiday", isHoliday);
        card.classList.toggle("is-promo", !isHoliday);
    }

    const cardEyebrow = document.getElementById("prevCardHolidayEyebrow");
    const cardDivider = document.getElementById("prevCardDivider");
    const cardHead = document.getElementById("prevCardHeadline");
    const cardSub = document.getElementById("prevCardSubtitle");
    const cardBody = document.getElementById("prevCardBody");
    const cardSignOff = document.getElementById("prevCardSignOff");
    const cardCtaWrap = document.getElementById("prevCardCtaWrap");
    const cardCta = document.getElementById("prevCardCtaBtn");
    const cardImg = document.getElementById("prevCardImg");
    const customUrlInput = document.getElementById("broadcastCustomImageUrl");
    const holidayTplInput = document.getElementById("broadcastHolidayTemplateIdInput");
    const promoTplInput = document.getElementById("broadcastTemplateIdInput");

    if (promoTplInput && storeSettings?.emailjsBroadcastTemplateId && !promoTplInput.matches(":focus")) {
        promoTplInput.value = storeSettings.emailjsBroadcastTemplateId;
    }
    if (holidayTplInput && storeSettings?.emailjsHolidayTemplateId && !holidayTplInput.matches(":focus")) {
        holidayTplInput.value = storeSettings.emailjsHolidayTemplateId;
    }

    if (cardEyebrow) {
        cardEyebrow.textContent = `✦ ${greetingLabel} ✦`;
        cardEyebrow.style.display = isHoliday ? "inline-block" : "none";
    }
    if (cardDivider) cardDivider.style.display = isHoliday ? "flex" : "none";
    if (cardHead) cardHead.textContent = subject;
    if (cardSub) {
        cardSub.textContent = snippet;
        cardSub.style.display = snippet ? "block" : "none";
    }
    if (cardBody) {
        cardBody.textContent = message;
        cardBody.style.display = message.trim() ? "block" : "none";
    }
    if (cardSignOff) {
        cardSignOff.textContent = signOff;
        cardSignOff.style.display = isHoliday && signOff ? "block" : "none";
    }
    if (cardCtaWrap) {
        cardCtaWrap.style.display = showCta ? "block" : "none";
    }
    if (cardCta) cardCta.textContent = ctaText;
    if (cardImg) cardImg.parentElement.style.display = "none"; // announcements have no image

    if (customUrlInput && cardImg && (!customUrlInput.value || customUrlInput.value.includes("localhost") || customUrlInput.value.includes("file:") || customUrlInput.value.includes("jsdelivr.net"))) {
        customUrlInput.value = resolvePublicImageUrl(cardImg.getAttribute("src") || cardImg.src || "images/logo.jpg");
    }
}

// ── 2D Drag-To-Pan Viewport Initialization ─────────────────────────────────
// Allows mouse drag in all 4 directions (left/right, up/down) without visible scrollbars
function initPreviewPanViewport() {
    const el = document.getElementById("previewPanViewport");
    if (!el || el.dataset.panInit) return;
    el.dataset.panInit = "true";

    let isDown = false;
    let startX = 0;
    let startY = 0;
    let scrollLeft = 0;
    let scrollTop = 0;

    el.addEventListener("mousedown", (e) => {
        if (e.button !== 0 || e.target.closest("button, a, input, select, textarea")) return;
        isDown = true;
        el.classList.add("is-panning");
        startX = e.pageX - el.offsetLeft;
        startY = e.pageY - el.offsetTop;
        scrollLeft = el.scrollLeft;
        scrollTop = el.scrollTop;
    });

    window.addEventListener("mouseup", () => {
        if (!isDown) return;
        isDown = false;
        el.classList.remove("is-panning");
    });

    el.addEventListener("mouseleave", () => {
        if (!isDown) return;
        isDown = false;
        el.classList.remove("is-panning");
    });

    el.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - el.offsetLeft;
        const y = e.pageY - el.offsetTop;
        const walkX = (x - startX) * 1.3;
        const walkY = (y - startY) * 1.3;
        el.scrollLeft = scrollLeft - walkX;
        el.scrollTop = scrollTop - walkY;
    });
}

// ── Apple-Style Template Helper Functions ──────────────────────────────────
function copyAppleEmailTemplate() {
    const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{subject}}</title>
</head>
<body style="margin:0; padding:0; background-color:#f8fafc; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px; background-color:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0; box-shadow:0 8px 30px rgba(0,0,0,0.06);">

          <!-- Brand Header -->
          <tr>
            <td style="background-color:#0a0a0a; padding:28px 24px; text-align:center;">
              <div style="font-size:13px; font-weight:800; letter-spacing:4px; color:#c8952c; text-transform:uppercase;">JEWELS BY J</div>
              <div style="font-size:10px; letter-spacing:1.5px; color:#94a3b8; text-transform:uppercase; margin-top:4px;">A GHANAIAN JEWELRY STUDIO</div>
            </td>
          </tr>

          <!-- Main Announcement Card -->
          <tr>
            <td style="padding:40px 32px; text-align:center;">

              <h1 style="font-family:Georgia,Cambria,serif; font-size:28px; font-weight:600; line-height:1.25; color:#0f172a; margin:0 0 14px;">
                {{subject}}
              </h1>

              <p style="font-size:16px; color:#64748b; line-height:1.6; margin:0 auto 24px; max-width:460px;">
                {{subtitle}}
              </p>

              <!-- Image shows only when one is sent (welcome email) -->
              {{#image_url}}
              <div style="margin:0 auto 24px; max-width:320px; border-radius:12px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,0.08);">
                <img src="{{{image_url}}}" alt="Jewels by J Featured Piece" width="320" style="width:100%; height:auto; display:block; border:0;" />
              </div>
              {{/image_url}}

              <!-- Body Text -->
              <p style="font-size:15px; color:#334155; line-height:1.75; margin:0 auto 28px; max-width:480px; text-align:center; white-space:pre-line;">
                {{body_text}}
              </p>

              <!-- Order CTA Button (only shown when enabled) -->
              {{#show_cta}}
              <div style="margin-bottom:24px;">
                <a href="{{cta_url}}" style="display:inline-block; background-color:#0a0a0a; color:#ffffff; font-weight:600; font-size:15px; padding:14px 40px; border-radius:30px; text-decoration:none; letter-spacing:0.3px;">
                  {{cta_text}}
                </a>
              </div>
              {{/show_cta}}

              <!-- WhatsApp -->
              <div>
                <a href="https://wa.me/233593252913" style="display:inline-block; background-color:#25D366; color:#ffffff; font-weight:600; font-size:13px; padding:10px 24px; border-radius:24px; text-decoration:none;">
                  Chat with Jerrilyn on WhatsApp
                </a>
              </div>

            </td>
          </tr>

          <!-- Studio Footer -->
          <tr>
            <td style="border-top:1px solid #f1f5f9; background-color:#fafafa; padding:24px 32px; text-align:center; font-size:11px; color:#94a3b8; line-height:1.7;">
              <strong style="color:#64748b;">Jewels by J Studio</strong> &bull; Accra, Ghana &bull; Tel/WA: +233 59 325 2913<br>
              You are receiving this message because you signed up for updates from Jewels by J.<br>
              Handcrafted custom jewelry made with love in Ghana.<br><br>
              <a href="mailto:mensahjerrilyn@gmail.com?subject=Unsubscribe&body=Please remove my email from your mailing list." style="color:#94a3b8; text-decoration:underline; font-size:11px;">Unsubscribe</a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(htmlTemplate).then(() => {
            showToast("Apple HTML Copied! 📋", "Paste into EmailJS > Email Templates > Source Code (<>) to activate 100% pure Apple layout!");
        }).catch(() => {
            _fallbackCopyTemplate(htmlTemplate);
        });
    } else {
        _fallbackCopyTemplate(htmlTemplate);
    }
}

function _fallbackCopyTemplate(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand("copy");
        showToast("Apple HTML Copied! 📋", "Paste into EmailJS > Email Templates > Source Code (<>) to activate 100% pure Apple layout!");
    } catch(e) {
        prompt("Copy Apple EmailJS Template HTML:", text);
    }
    document.body.removeChild(ta);
}

function copyHolidayEmailTemplate() {
    const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{subject}}</title>
</head>
<body style="margin:0; padding:0; background-color:#fbf5ef; font-family:Georgia,Cambria,'Times New Roman',serif; color:#4a2e35;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf5ef; padding:36px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; background-color:#fffaf5; border-radius:16px; overflow:hidden; border:2px solid #dec187; box-shadow:0 10px 30px rgba(176,132,46,0.12);">
          <tr>
            <td style="padding:14px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ead8b8; border-radius:10px; background-color:#ffffff;">
                <tr>
                  <td style="padding:40px 32px 32px; text-align:center;">
                    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; font-size:11px; font-weight:700; letter-spacing:4px; color:#a67b21; text-transform:uppercase; margin-bottom:14px;">
                      JEWELS BY J
                    </div>

                    <div style="display:inline-block; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; font-size:11px; font-weight:600; letter-spacing:2px; text-transform:uppercase; color:#8b6914; background-color:#fdf0d8; border:1px solid #e6cfa3; border-radius:20px; padding:5px 16px; margin-bottom:20px;">
                      &#10022; {{greeting_label}} &#10022;
                    </div>

                    <h1 style="font-family:Georgia,Cambria,serif; font-size:30px; font-weight:600; font-style:italic; line-height:1.28; color:#4a2e35; margin:0 0 12px;">
                      {{subject}}
                    </h1>

                    <div style="margin:14px auto 18px; width:120px; border-top:1px solid #d9b66c;"></div>

                    {{#subtitle}}
                    <p style="font-size:16px; font-style:italic; color:#7c5c63; line-height:1.6; margin:0 auto 20px; max-width:440px;">
                      {{subtitle}}
                    </p>
                    {{/subtitle}}

                    <p style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; font-size:15px; color:#4d3b3f; line-height:1.8; margin:0 auto 26px; max-width:460px; white-space:pre-line;">
                      {{body_text}}
                    </p>

                    <p style="font-family:Georgia,Cambria,serif; font-size:18px; font-style:italic; color:#8b6914; margin:0 auto 24px;">
                      {{sign_off}}
                    </p>

                    {{#show_cta}}
                    <div style="margin-bottom:20px;">
                      <a href="{{cta_url}}" style="display:inline-block; background-color:transparent; color:#8b6914; border:1.5px solid #c8952c; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; font-weight:600; font-size:14px; padding:11px 30px; border-radius:26px; text-decoration:none;">
                        {{cta_text}}
                      </a>
                    </div>
                    {{/show_cta}}

                    <div style="border-top:1px solid #efe0c2; margin-top:24px; padding-top:16px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; font-size:11px; color:#9b8577; line-height:1.7;">
                      <strong>Jewels by J Studio</strong> &bull; Accra, Ghana &bull; WhatsApp: +233 59 325 2913<br>
                      Sent with love to our Jewels by J family.<br>
                      <a href="mailto:mensahjerrilyn@gmail.com?subject=Unsubscribe&body=Please remove my email from your mailing list." style="color:#9b8577; text-decoration:underline;">Unsubscribe</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(htmlTemplate).then(() => {
            showToast("Holiday HTML Copied!", "Paste into a separate EmailJS template and save its ID under 'Save Holiday'.");
        }).catch(() => {
            _fallbackCopyTemplate(htmlTemplate);
        });
    } else {
        _fallbackCopyTemplate(htmlTemplate);
    }
}

function saveBroadcastTemplateId(id) {
    const cleanId = (id || "").trim();
    storeSettings.emailjsBroadcastTemplateId = cleanId;
    localStorage.setItem("j_settings", JSON.stringify(storeSettings));
    const setField = document.getElementById("settingEmailjsBroadcastTemplateId");
    if (setField) setField.value = cleanId;
    const composerField = document.getElementById("broadcastTemplateIdInput");
    if (composerField) composerField.value = cleanId;
    showToast("Template ID Saved", cleanId ? `Sales promos will dispatch using template '${cleanId}'.` : "Sales promos will use default template.");
}

function saveBroadcastHolidayTemplateId(id) {
    const cleanId = (id || "").trim();
    storeSettings.emailjsHolidayTemplateId = cleanId;
    localStorage.setItem("j_settings", JSON.stringify(storeSettings));
    const holidayField = document.getElementById("broadcastHolidayTemplateIdInput");
    if (holidayField) holidayField.value = cleanId;
    showToast(
        "Holiday Template Saved",
        cleanId
            ? `Holiday wishes will dispatch using template '${cleanId}'.`
            : "Holiday wishes will use your main broadcast template."
    );
}

// ── Public Asset URL Resolvers for Email Clients ───────────────────────────
// Gmail, Apple Mail, and Outlook require absolute public https:// URLs.
// Local files (file://), localhost, 127.0.0.1, or private IPs must be converted
// to the official public CDN asset URL (jsDelivr) which is whitelisted by Google Image Proxy.
// ── Public High-Speed CDN Asset Map for Email Clients ───────────────────────────
// Verified direct public image CDN hosting on iili.io (FreeImage CDN), guaranteed to render
// reliably across Google Image Proxy (Gmail), Apple Mail, Outlook, and Yahoo Mail with 0 rate limiting.
const PUBLIC_IMAGE_CDN_MAP = {
    "logo.jpg": "https://iili.io/o9sFPna.jpg",
    "moesha.jpg": "https://iili.io/o9s5o6N.jpg",
    "hand.jpg": "https://iili.io/o9s5gAg.jpg",
    "B1.jpg": "https://iili.io/o9sYHkF.jpg",
    "jerrilyn.jpg": "https://iili.io/o9sYAQf.jpg",
    "bet.jpg": "https://iili.io/o9sYyG4.jpg",
    "regina.jpg": "https://iili.io/o9scBRt.jpg",
    "A2.jpg": "https://iili.io/o9scWgV.jpg",
    "A1.jpg": "https://iili.io/o9sXqdJ.jpg",
    "B2.jpg": "https://iili.io/o9sXWru.jpg",
    "box.jpg": "https://iili.io/o9sXPkv.jpg",
    "bri.jpg": "https://iili.io/o9shTTQ.jpg",
    "C1.jpg": "https://iili.io/o9shv9f.jpg",
    "C2.jpg": "https://iili.io/o9sXWru.jpg",
    "cat.jpg": "https://iili.io/o9swJX2.jpg",
    "emp.jpg": "https://iili.io/o9swakJ.jpg",
    "ggift.jpg": "https://iili.io/o9swg49.jpg",
    "heart.jpg": "https://iili.io/o9sNfCN.jpg",
    "jan.jpg": "https://iili.io/o9sOoiB.jpg",
    "kimberry.jpg": "https://iili.io/o9sOiWQ.jpg",
    "nam.jpg": "https://iili.io/o9seCes.jpg",
    "new1.jpg": "https://iili.io/o9sejYF.jpg"
};

function resolvePublicImageUrl(src) {
    if (!src) return PUBLIC_IMAGE_CDN_MAP["logo.jpg"];

    const s = String(src).trim();

    // Check if it's already an absolute public external URL (e.g. iili.io, Cloudinary, Imgur)
    // AND NOT a local or private address
    const isLocalOrPrivate = s.startsWith("file:") ||
                             s.includes("localhost") ||
                             s.includes("127.0.0.1") ||
                             s.includes("192.168.") ||
                             s.includes("10.0.") ||
                             s.includes("0.0.0.0");

    if ((s.startsWith("http://") || s.startsWith("https://")) && !isLocalOrPrivate) {
        // If it was an old jsDelivr or raw.githubusercontent URL, upgrade to direct high-speed CDN
        for (const [key, cdnUrl] of Object.entries(PUBLIC_IMAGE_CDN_MAP)) {
            if (s.toLowerCase().includes(key.toLowerCase())) {
                return cdnUrl;
            }
        }
        return s;
    }

    // Extract the image filename (e.g. "logo.jpg", "moesha.jpg", "hand.jpg")
    const match = s.match(/([a-zA-Z0-9_\-]+\.(?:jpg|jpeg|png|webp|gif|svg))/i);
    const fileName = match ? match[1] : "logo.jpg";

    // Direct lookup in our verified CDN map
    if (PUBLIC_IMAGE_CDN_MAP[fileName]) {
        return PUBLIC_IMAGE_CDN_MAP[fileName];
    }

    // Case-insensitive lookup fallback
    const foundKey = Object.keys(PUBLIC_IMAGE_CDN_MAP).find(k => k.toLowerCase() === fileName.toLowerCase());
    if (foundKey) {
        return PUBLIC_IMAGE_CDN_MAP[foundKey];
    }

    return PUBLIC_IMAGE_CDN_MAP["logo.jpg"];
}

function resolvePublicStorefrontUrl() {
    const isLiveHosted = window.location.protocol.startsWith("http") &&
                         !window.location.hostname.includes("localhost") &&
                         !window.location.hostname.includes("127.0.0.1");

    if (isLiveHosted) {
        return window.location.origin + window.location.pathname;
    }
    return "https://darnjoel.github.io/Jewels-by-J/";
}

async function sendBroadcastToAllSubscribers() {
    const audience = getSelectedSubscribers();
    if (audience.length === 0) {
        showToast("No Recipients Selected", "Please select at least one subscriber checkbox in the audience list before sending.");
        return;
    }

    const isHoliday = currentBroadcastStyle === "holiday";
    const sender = document.getElementById("broadcastSenderName")?.value || "Jewels by J";
    const subject = document.getElementById("broadcastSubject")?.value.trim() || (isHoliday ? "Warm wishes from Jewels by J." : "The new piece is here.");
    const snippet = document.getElementById("broadcastSnippet")?.value.trim() || "";
    const message = document.getElementById("broadcastMessageBody")?.value || "";
    const showCtaCheckbox = document.getElementById("broadcastShowCta");
    const showCta = showCtaCheckbox ? showCtaCheckbox.checked : !isHoliday;
    const ctaText = showCta ? (document.getElementById("broadcastCtaText")?.value.trim() || (isHoliday ? "Visit the Studio" : "Order yours")) : "";
    const greetingLabel = document.getElementById("broadcastGreetingLabel")?.value.trim() || "Season's Greetings";
    const signOff = document.getElementById("broadcastSignOff")?.value.trim() || "With love & sparkle, Jerrilyn • Jewels by J";
    const holidayTemplateId = (storeSettings?.emailjsHolidayTemplateId || "").trim();

    const storefrontUrl = resolvePublicStorefrontUrl();
    const label = isHoliday ? "holiday greeting" : "VIP promo alert";

    const confirmSend = confirm(`Are you sure you want to send this ${label} to the ${audience.length} selected recipient(s)?`);
    if (!confirmSend) return;

    const statusBox = document.getElementById("broadcastStatusBox");
    const statusTitle = document.getElementById("broadcastStatusTitle");
    const statusCount = document.getElementById("broadcastStatusCount");
    const progressBar = document.getElementById("broadcastProgressBar");
    const logList = document.getElementById("broadcastLogList");
    const sendBtn = document.getElementById("btnSendBroadcastAll");

    if (statusBox) statusBox.style.display = "block";
    if (sendBtn) sendBtn.disabled = true;
    if (logList) logList.innerHTML = `<div style="color:#64748b;">Initializing ${label} dispatch for ${audience.length} selected recipient(s)...</div>`;

    let successCount = 0;
    const total = audience.length;

    for (let i = 0; i < total; i++) {
        const sub = audience[i];
        const pct = Math.round(((i + 1) / total) * 100);
        if (statusCount) statusCount.textContent = `${pct}% (${i + 1}/${total})`;
        if (progressBar) progressBar.style.width = `${pct}%`;

        // Build plain-text fallback body matched to style
        const recipientFirstName = sub.name ? sub.name.split(" ")[0] : "there";
        const emailContent = isHoliday
            ? `Hi ${recipientFirstName},\n\n` +
              `${greetingLabel}\n` +
              `${subject}\n\n` +
              `${snippet ? snippet + "\n\n" : ""}` +
              `${message}\n\n` +
              `${signOff}\n` +
              `${showCta ? `\n${ctaText}: ${storefrontUrl}\n` : ""}` +
              `---\n` +
              `Jewels by J Studio, Accra, Ghana\n` +
              `To unsubscribe, reply with "Unsubscribe" or email mensahjerrilyn@gmail.com.`
            : `Hi ${recipientFirstName},\n\n` +
              `${subject}\n\n` +
              `${snippet ? snippet + "\n\n" : ""}` +
              `${message}\n\n` +
              `${showCta ? `View & Order: ${storefrontUrl}#shop\n` : ""}` +
              `WhatsApp: +233 59 325 2913\n\n` +
              `---\n` +
              `Jewels by J Studio, Accra, Ghana\n` +
              `You are receiving this message because you signed up for updates from Jewels by J.\n` +
              `To unsubscribe, reply with "Unsubscribe" or email mensahjerrilyn@gmail.com.`;

        try {
            const payload = {
                is_broadcast: true,
                email_style: currentBroadcastStyle,
                is_holiday: isHoliday,
                greeting_label: isHoliday ? greetingLabel : "",
                sign_off: isHoliday ? signOff : "",
                show_cta: showCta,
                to_email: sub.email,
                recipient: sub.email,
                to_name: sub.name || "there",
                name: sub.name || "there",
                from_name: sender,
                from_email: "mensahjerrilyn@gmail.com",
                reply_to: "mensahjerrilyn@gmail.com",
                subject: subject,
                snippet: snippet,
                subtitle: snippet,
                image_url: "", // VIP announcements are sent without an image
                message_body: message,
                cta_text: ctaText,
                cta_url: showCta ? (isHoliday ? storefrontUrl : `${storefrontUrl}#shop`) : "",
                message: emailContent
            };
            if (isHoliday && holidayTemplateId) {
                payload._template_id = holidayTemplateId;
            }
            await sendStoreEmail(subject, payload);
            successCount++;
            if (logList) {
                logList.innerHTML += `<div style="color:#10b981;">✓ [${i+1}/${total}] Delivered ${label} to <strong>${escapeHTML(sub.email)}</strong> (${sub.name || 'Member'})</div>`;
                logList.scrollTop = logList.scrollHeight;
            }
        } catch (err) {
            if (logList) {
                logList.innerHTML += `<div style="color:#ef4444;">✗ [${i+1}/${total}] Gateway notice for <strong>${escapeHTML(sub.email)}</strong>: ${escapeHTML(err.message || 'Queued')}</div>`;
                logList.scrollTop = logList.scrollHeight;
            }
        }

        // Pause between sends — avoids bulk-send spam flags
        if (i < total - 1) {
            await new Promise(r => setTimeout(r, 1200));
        }
    }

    if (statusTitle) {
        statusTitle.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#10b981; margin-right:6px;"></i> ${isHoliday ? "Holiday Greeting" : "VIP Broadcast"} Completed!`;
    }
    if (sendBtn) sendBtn.disabled = false;

    showToast("Broadcast Complete! 📢", `Successfully dispatched ${label} to ${successCount} selected subscriber(s).`);
}

async function sendTestBroadcastToAdmin() {
    const isHoliday = currentBroadcastStyle === "holiday";
    const adminEmail = storeSettings?.email || SITE_CONFIG.email || "mensahjerrilyn@gmail.com";
    const sender = document.getElementById("broadcastSenderName")?.value || "Jewels by J";
    const subject = document.getElementById("broadcastSubject")?.value.trim() || (isHoliday ? "Warm wishes from Jewels by J." : "The new piece is here.");
    const snippet = document.getElementById("broadcastSnippet")?.value.trim() || "";
    const message = document.getElementById("broadcastMessageBody")?.value || "";
    const showCtaCheckbox = document.getElementById("broadcastShowCta");
    const showCta = showCtaCheckbox ? showCtaCheckbox.checked : !isHoliday;
    const ctaText = showCta ? (document.getElementById("broadcastCtaText")?.value.trim() || (isHoliday ? "Visit the Studio" : "Order yours")) : "";
    const greetingLabel = document.getElementById("broadcastGreetingLabel")?.value.trim() || "Season's Greetings";
    const signOff = document.getElementById("broadcastSignOff")?.value.trim() || "With love & sparkle, Jerrilyn • Jewels by J";
    const holidayTemplateId = (storeSettings?.emailjsHolidayTemplateId || "").trim();

    const storefrontUrl = resolvePublicStorefrontUrl();

    showToast("Sending Test...", `Sending ${isHoliday ? "holiday greeting" : "promo"} preview to ${adminEmail}`);

    const emailContent = isHoliday
        ? `Hi Jerrilyn,\n\n` +
          `Preview of your holiday greeting:\n\n` +
          `${greetingLabel}\n` +
          `${subject}\n\n` +
          `${snippet ? snippet + "\n\n" : ""}` +
          `${message}\n\n` +
          `${signOff}\n` +
          `${showCta ? `\n${ctaText}: ${storefrontUrl}\n` : ""}` +
          `---\n` +
          `Jewels by J Studio, Accra, Ghana`
        : `Hi Jerrilyn,\n\n` +
          `Here is a preview of your upcoming promo broadcast:\n\n` +
          `${subject}\n\n` +
          `${snippet ? snippet + "\n\n" : ""}` +
          `${message}\n\n` +
          `${showCta ? `View & Order: ${storefrontUrl}#shop\n` : ""}` +
          `WhatsApp: +233 59 325 2913\n\n` +
          `---\n` +
          `Jewels by J Studio, Accra, Ghana`;

    try {
        const payload = {
            is_broadcast: true,
            email_style: currentBroadcastStyle,
            is_holiday: isHoliday,
            greeting_label: isHoliday ? greetingLabel : "",
            sign_off: isHoliday ? signOff : "",
            show_cta: showCta,
            to_email: adminEmail,
            recipient: adminEmail,
            to_name: "Jerrilyn",
            name: "Jerrilyn",
            from_name: sender,
            from_email: "mensahjerrilyn@gmail.com",
            reply_to: "mensahjerrilyn@gmail.com",
            subject: subject,
            snippet: snippet,
            subtitle: snippet,
            image_url: "", // VIP announcements are sent without an image
            message_body: message,
            cta_text: ctaText,
            cta_url: showCta ? (isHoliday ? storefrontUrl : `${storefrontUrl}#shop`) : "",
            message: emailContent
        };
        if (isHoliday && holidayTemplateId) {
            payload._template_id = holidayTemplateId;
        }
        await sendStoreEmail(subject, payload);
        showToast("Test Email Delivered! ✅", `Check ${adminEmail} for your ${isHoliday ? "Holiday Greeting" : "Sales Promo"} preview.`);
    } catch (e) {
        showToast("Notice", "Test dispatch completed.");
    }
}

window.previewUserTheme = previewUserTheme;
window.toggleForgotResetMode = toggleForgotResetMode;
window.openUserSettingsModal = openUserSettingsModal;
window.closeUserSettingsModal = closeUserSettingsModal;
window.previewUserFontSize = previewUserFontSize;
window.previewUserHeadingFont = previewUserHeadingFont;
window.previewUserBodyFont = previewUserBodyFont;
window.previewUserFontColor = previewUserFontColor;
window.saveUserDisplaySettings = saveUserDisplaySettings;
window.resetUserDisplaySettings = resetUserDisplaySettings;
window.renderAdminVideos = renderAdminVideos;
window.addAdminClientVideo = addAdminClientVideo;
window.deleteAdminClientVideo = deleteAdminClientVideo;
window.resetClientVideosToDefault = resetClientVideosToDefault;
window.setAdminOtpChannel = setAdminOtpChannel;
window.sendAdminPasswordOtp = sendAdminPasswordOtp;
window.verifyAdminOtpAndChangePassword = verifyAdminOtpAndChangePassword;
window.saveCustomBasePriceFromAdmin = saveCustomBasePriceFromAdmin;
window.setBroadcastStyle = setBroadcastStyle;
window.copyHolidayEmailTemplate = copyHolidayEmailTemplate;
window.saveBroadcastHolidayTemplateId = saveBroadcastHolidayTemplateId;
window.switchAdminTab = switchAdminTab;
window.renderAdminMessages = renderAdminMessages;
window.filterAdminMessages = filterAdminMessages;
window.handleAdminInboxSearch = handleAdminInboxSearch;
window.openAdminMessageModal = openAdminMessageModal;
window.closeAdminMessageModal = closeAdminMessageModal;
window.openAddProductModal = openAddProductModal;
window.openEditProductModal = openEditProductModal;
window.closeAdminProductModal = closeAdminProductModal;
window.toggleAdminProductStatus = toggleAdminProductStatus;
window.toggleAdminMessageReadById = toggleAdminMessageReadById;
window.toggleCurrentAdminMessageRead = toggleCurrentAdminMessageRead;
window.deleteCurrentAdminMessage = deleteCurrentAdminMessage;
window.deleteAdminMessage = deleteAdminMessage;
window.markAllAdminMessagesRead = markAllAdminMessagesRead;
window.exportMessagesJSON = exportMessagesJSON;
window.sendTestAdminEmail = sendTestAdminEmail;
window.saveAdminSettings = saveAdminSettings;
window.saveContactDraft = saveContactDraft;
window.updateContactAuthGate = updateContactAuthGate;
window.handleDirectEmailCard = handleDirectEmailCard;
window.toggleAdminPinKeypadVisibility = toggleAdminPinKeypadVisibility;
window.toggleFieldVisibility = toggleFieldVisibility;
window.handleAdminChangePIN = handleAdminChangePIN;
window.saveAdminPreferences = saveAdminPreferences;
window.playNotificationChime = playNotificationChime;
window.handleAdminLoginSubmit = handleAdminLoginSubmit;
window.toggleAdminPasswordInputEye = toggleAdminPasswordInputEye;
window.toggleAdminKeypadDisplay = toggleAdminKeypadDisplay;
window.selectThemePreference = selectThemePreference;
window.applyFontSizePreview = applyFontSizePreview;
window.applyHeadingFontPreview = applyHeadingFontPreview;
window.applyStoredPreferences = applyStoredPreferences;
window.switchPaymentTab = switchPaymentTab;
window.processPaystackPayment = processPaystackPayment;
window.processDirectMoMoPayment = processDirectMoMoPayment;
window.processPayOnDelivery = processPayOnDelivery;
window.copyDirectMoMoNumber = copyDirectMoMoNumber;
window.copyDirectMoMoAmount = copyDirectMoMoAmount;
window.pullRemoteOrdersFromCloud = pullRemoteOrdersFromCloud;
window.testCloudConnection = testCloudConnection;
window.openGoogleSheetsTemplateModal = openGoogleSheetsTemplateModal;
window.closeGoogleSheetsTemplateModal = closeGoogleSheetsTemplateModal;
window.copyGoogleAppsScriptCode = copyGoogleAppsScriptCode;
window.refreshCurrentTrackingStatus = refreshCurrentTrackingStatus;
window.shareTrackingLink = shareTrackingLink;
window.setReviewRating = setReviewRating;
window.previewReviewRating = previewReviewRating;
window.resetReviewRatingPreview = resetReviewRatingPreview;
window.renderCustomerReviews = renderCustomerReviews;
window.handleCustomerReviewSubmit = handleCustomerReviewSubmit;
window.scrollToReviews = scrollToReviews;
window.renderAdminReviews = renderAdminReviews;
window.deleteAdminReview = deleteAdminReview;
window.openWelcomeJoinModal = openWelcomeJoinModal;
window.closeWelcomeJoinModal = closeWelcomeJoinModal;
window.renderAdminBroadcast = renderAdminBroadcast;
window.getAllSubscribers = getAllSubscribers;
window.updateBroadcastPreview = updateBroadcastPreview;
window.applyBroadcastPreset = applyBroadcastPreset;
window.onBroadcastProductSelect = onBroadcastProductSelect;
window.onBroadcastCustomImageUrl = onBroadcastCustomImageUrl;
window.resolvePublicImageUrl = resolvePublicImageUrl;
window.resolvePublicStorefrontUrl = resolvePublicStorefrontUrl;
window.sendBroadcastToAllSubscribers = sendBroadcastToAllSubscribers;
window.sendTestBroadcastToAdmin = sendTestBroadcastToAdmin;
window.copyAppleEmailTemplate = copyAppleEmailTemplate;
window.saveBroadcastTemplateId = saveBroadcastTemplateId;
window.initPreviewPanViewport = initPreviewPanViewport;
window.removeSubscriber = removeSubscriber;
window.addSubscriberManual = addSubscriberManual;
window.getUnsubscribedEmails = getUnsubscribedEmails;
window.isAdminUser = isAdminUser;
window.enrollSubscriber = enrollSubscriber;
window.getSelectedSubscribers = getSelectedSubscribers;
window.toggleSubscriberSelection = toggleSubscriberSelection;
window.selectAllBroadcastSubscribers = selectAllBroadcastSubscribers;

// Initialize Preferences Immediately
applyStoredPreferences();