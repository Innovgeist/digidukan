export type HomeLanguage = "en" | "hi";

export const defaultHomeLanguage: HomeLanguage = "en";
export const homeLanguageCookie = "dd-home-lang";

export function parseHomeLanguage(value: string | undefined): HomeLanguage {
  return value === "hi" ? "hi" : defaultHomeLanguage;
}

type Faq = { q: string; a: string };
type Step = { title: string; body: string };
type Feature = { title: string; body: string };
type Pain = { before: string; after: string };

export type HomeCopy = {
  meta: { title: string; description: string };
  nav: {
    links: { href: string; label: string }[];
    login: string;
    start: string;
    menu: string;
    close: string;
    switchTo: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    primary: string;
    secondary: string;
    chips: string[];
    invite: string;
    inviteLink: string;
    qrCaption: string;
    flow: {
      steps: string[];
      camera: string;
      open: string;
      cartTitle: string;
      total: string;
      send: string;
      opening: string;
      powered: string;
    };
  };
  madeFor: { label: string; items: string[] };
  pains: { eyebrow: string; title: string; body: string; beforeLabel: string; afterLabel: string; items: Pain[] };
  how: { eyebrow: string; title: string; body: string; steps: Step[] };
  demo: {
    eyebrow: string;
    title: string;
    body: string;
    tabs: { restaurant: string; boutique: string; salon: string };
    add: string;
    sample: string;
    chatTitle: string;
    chatEmpty: string;
    chatHint: string;
    send: string;
    total: string;
    items: string;
    reset: string;
    note: string;
  };
  features: { eyebrow: string; title: string; titleAccent: string; body: string; groups: { title: string; items: Feature[] }[]; paidTag: string };
  owner: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    statsTitle: string;
    statsRange: string;
    sample: string;
    stats: string[];
    qrTitle: string;
    qrBody: string;
    layouts: string[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    body: string;
    free: { name: string; price: string; per: string; blurb: string; points: string[]; cta: string };
    paid: { name: string; price: string; per: string; blurb: string; points: string[]; cta: string; badge: string };
    footnote: string;
  };
  faq: { eyebrow: string; title: string; items: Faq[] };
  final: { eyebrow: string; title: string; body: string; primary: string; secondary: string };
  footer: {
    tagline: string;
    product: string;
    account: string;
    rights: string;
    chat: string;
    more: string;
    moreBody: string;
    by: string;
    made: string;
    products: { name: string; href: string; body: string }[];
  };
};

const en: HomeCopy = {
  meta: {
    title: "DigiDukan — Your shop on every phone, orders on WhatsApp",
    description:
      "Make a mobile catalogue for your shop, share it with a QR code, and get every order as a neat WhatsApp message. Free plan. No app for customers. Zero commission.",
  },
  nav: {
    links: [
      { href: "#how", label: "How it works" },
      { href: "#demo", label: "Demo" },
      { href: "#features", label: "Features" },
      { href: "#pricing", label: "Pricing" },
      { href: "#faq", label: "FAQ" },
    ],
    login: "Log in",
    start: "Start free",
    menu: "Open menu",
    close: "Close menu",
    switchTo: "हिंदी",
  },
  hero: {
    eyebrow: "Apni dukaan, ab har phone par",
    title: "Your shop on every phone.",
    titleAccent: "Orders straight to WhatsApp.",
    body: "Put your products, prices and photos in one simple catalogue. Customers scan your QR, pick what they want, and the full order lands in your WhatsApp.",
    primary: "Start free",
    secondary: "Try the demo",
    chips: ["Free plan", "No app for customers", "Zero commission"],
    invite: "Sign-up needs an invite code for now.",
    inviteLink: "Ask us for one",
    qrCaption: "Scan to order",
    flow: {
      steps: ["Scan the QR", "Menu opens", "Add items", "Tap View", "Send on WhatsApp"],
      camera: "Point your camera at the QR",
      open: "Open shop",
      cartTitle: "Your order",
      total: "Total",
      send: "Send order on WhatsApp",
      opening: "Opening WhatsApp…",
      powered: "Powered by",
    },
  },
  madeFor: {
    label: "Har dukaan ke liye",
    items: ["Kirana stores", "Cafes & restaurants", "Dhabas & tiffin", "Bakeries & sweets", "Salons & parlours", "Boutiques", "Gift shops"],
  },
  pains: {
    eyebrow: "Roz ki problem",
    title: "Still sending menu photos on WhatsApp?",
    body: "Most local orders already happen on WhatsApp. DigiDukan just makes them clear, quick and correct.",
    beforeLabel: "Today",
    afterLabel: "With DigiDukan",
    items: [
      {
        before: "Sending the same blurry menu photo to every customer.",
        after: "One link with every item, price and photo. Always up to date.",
      },
      {
        before: "Orders like “bhaiya, woh wala bhej do” that need five replies.",
        after: "Customers pick from your list, so you get item, quantity and total.",
      },
      {
        before: "Reprinting the menu every time a price changes.",
        after: "Change a price from your dashboard. The QR stays the same.",
      },
    ],
  },
  how: {
    eyebrow: "Shuru karna aasan hai",
    title: "Live in three steps",
    body: "No website, no developer, no app to install.",
    steps: [
      {
        title: "Set up your shop",
        body: "A guided setup asks for your shop name, WhatsApp number, logo and colour, then your first category and items.",
      },
      {
        title: "Print your QR",
        body: "Download your QR, or print ready A4 sheets with 1, 4, 6 or 8 cards for the counter, tables and bills.",
      },
      {
        title: "Get orders on WhatsApp",
        body: "Customers add items and tap send. You get one clean message with items, quantities and the estimated total.",
      },
    ],
  },
  demo: {
    eyebrow: "Khud try karo",
    title: "See what your customer sees",
    body: "Tap + on a few items. The WhatsApp message builds itself — this is the exact format your shop receives.",
    tabs: { restaurant: "Restaurant", boutique: "Boutique", salon: "Salon" },
    add: "Add",
    sample: "Sample shop",
    chatTitle: "Order on WhatsApp",
    chatEmpty: "Add an item to see the order message.",
    chatHint: "Customer taps “Order on WhatsApp” and this message opens, ready to send.",
    send: "Order on WhatsApp",
    total: "Estimated total",
    items: "items",
    reset: "Clear",
    note: "Sample shops and prices. Your shop uses your own items, colour and number.",
  },
  features: {
    eyebrow: "Kya kya milta hai",
    title: "Built for the counter.",
    titleAccent: "Not for a tech team.",
    body: "Eight simple tools that bring orders to a local shop. If you can send a WhatsApp, you can run DigiDukan.",
    paidTag: "Paid",
    groups: [
      {
        title: "Your catalogue",
        items: [
          { title: "Categories & collections", body: "Group items into categories, and make collections like “Bestsellers” or “Wedding season”." },
          { title: "Photos, prices & offers", body: "Show the old price struck out, and mark items Bestseller or Sold out." },
          { title: "Veg / non-veg marks", body: "Food shops get the familiar green and red marks on every dish." },
          { title: "Search", body: "Customers find any item in your list in one tap." },
        ],
      },
      {
        title: "Your shop page",
        items: [
          { title: "Your brand", body: "Your logo, cover photo and colour on your own page and link." },
          { title: "Open / closed", body: "One switch tells customers when you are closed." },
          { title: "Offer banner", body: "Put “Free delivery above ₹300” at the top of your shop in seconds." },
          { title: "Call, directions, share", body: "One-tap buttons to call you, open the map, or share your shop." },
        ],
      },
    ],
  },
  owner: {
    eyebrow: "Dukaan aapke control mein",
    title: "One simple dashboard for the owner",
    body: "Add items, change prices, switch your shop to closed, and print new QR cards — all in one place.",
    points: [
      "Run up to 3 shops from one login on the Paid plan",
      "See views, QR scans and WhatsApp orders for the last 7 and 30 days (Paid)",
      "Change your shop link any time — the QR is regenerated for you",
    ],
    statsTitle: "Analytics",
    statsRange: "Last 7 days",
    sample: "Sample data",
    stats: ["Storefront views", "QR scans", "WhatsApp orders", "Cart adds"],
    qrTitle: "QR Studio",
    qrBody: "Print-ready A4 sheets",
    layouts: ["1 large", "4 medium", "6 small", "8 small"],
  },
  pricing: {
    eyebrow: "Saaf pricing",
    title: "Start free. Upgrade when you grow.",
    body: "No commission on any order, on any plan. Customers pay you directly, the way they do today.",
    free: {
      name: "Free",
      price: "₹0",
      per: "forever",
      blurb: "Everything a small shop needs to start taking orders.",
      points: [
        "1 shop",
        "Up to 25 items",
        "3 categories, 2 collections",
        "QR code + printable QR sheets",
        "WhatsApp ordering",
        "“Made with DigiDukan” badge on your page",
      ],
      cta: "Start free",
    },
    paid: {
      name: "Pro",
      price: "Talk to us",
      per: "",
      blurb: "For busy shops with a bigger catalogue.",
      badge: "For growing shops",
      points: [
        "Up to 3 shops",
        "Up to 500 items per shop",
        "Unlimited categories & collections",
        "Analytics: views, QR scans, WhatsApp orders",
        "No DigiDukan badge",
        "Full branding",
      ],
      cta: "Start free, upgrade later",
    },
    footnote: "Online payments and delivery are not part of DigiDukan. You confirm the order on WhatsApp and collect payment by UPI or cash, as usual.",
  },
  faq: {
    eyebrow: "Aapke sawaal",
    title: "Questions shop owners ask",
    items: [
      { q: "Do my customers need to download an app?", a: "No. Your shop opens in the phone’s browser when they scan your QR or tap your link. The order is sent from their own WhatsApp." },
      { q: "Does it work with normal WhatsApp, or do I need WhatsApp Business?", a: "Either works. Orders are sent to the WhatsApp number you add to your shop." },
      { q: "How do I receive an order?", a: "As a WhatsApp message with each item, quantity, line total, the estimated total and the customer’s note. You reply to confirm, just like any chat." },
      { q: "How do customers pay? Do you handle delivery?", a: "DigiDukan does not take payments or deliver. You collect payment your usual way — UPI or cash — and deliver or keep the order ready for pickup." },
      { q: "Do you take a commission on orders?", a: "No. The order goes straight from your customer to you. We never take a cut." },
      { q: "Do I need a website?", a: "No. You get your own shop page and link, like yourshop on DigiDukan, plus a QR code for it." },
      { q: "What do I get on the Free plan?", a: "1 shop, up to 25 items, 3 categories and 2 collections, your QR code and WhatsApp ordering. A small “Made with DigiDukan” badge shows on your page." },
      { q: "Can I change prices later?", a: "Yes, any time from your dashboard. Changes show on your shop page straight away, and your printed QR keeps working." },
      { q: "Why do I need an invite code?", a: "Sign-up is invite-only right now. Ask us for a code and we will help you get your shop live." },
    ],
  },
  final: {
    eyebrow: "Aaj hi shuru karo",
    title: "Your shop could take its first WhatsApp order today.",
    body: "Set up your catalogue, put the QR on your counter, and let customers order the easy way.",
    primary: "Start free",
    secondary: "Log in",
  },
  footer: {
    tagline: "Digital dukaan for local shops. QR catalogue, WhatsApp orders.",
    product: "Product",
    account: "Account",
    rights: "All rights reserved.",
    chat: "Chat with us on WhatsApp",
    more: "More from Innovgeist",
    moreBody: "Other products built by the same team.",
    by: "A product by",
    made: "Made in India, for the shops around you.",
    products: [
      { name: "Innovgeist", href: "https://innovgeist.com", body: "Automation and software for growing businesses" },
      { name: "Innovgeist Websites", href: "https://web.innovgeist.com", body: "Ready websites for local businesses" },
      { name: "Rakhi Sathi", href: "https://rakhisathi.innovgeist.com", body: "Send a digital rakhi card in minutes" },
      { name: "Acaera", href: "https://acaera.in", body: "NBA accreditation readiness for colleges" },
      { name: "Invoice Studio", href: "https://invoice.innovgeist.com", body: "Free invoice maker for small businesses" },
      { name: "SEO Engine", href: "https://github.com/replyre/seo-tool", body: "Open-source website SEO audit" },
    ],
  },
};

const hi: HomeCopy = {
  meta: {
    title: "DigiDukan — आपकी दुकान हर फ़ोन पर, ऑर्डर सीधे WhatsApp पर",
    description:
      "अपनी दुकान का मोबाइल कैटलॉग बनाएं, QR से शेयर करें और हर ऑर्डर साफ़ WhatsApp मैसेज में पाएं। Free प्लान। ग्राहक को कोई ऐप नहीं। कोई कमीशन नहीं।",
  },
  nav: {
    links: [
      { href: "#how", label: "कैसे काम करता है" },
      { href: "#demo", label: "डेमो" },
      { href: "#features", label: "फ़ीचर" },
      { href: "#pricing", label: "प्लान" },
      { href: "#faq", label: "सवाल" },
    ],
    login: "लॉगिन",
    start: "Free शुरू करें",
    menu: "मेनू खोलें",
    close: "मेनू बंद करें",
    switchTo: "English",
  },
  hero: {
    eyebrow: "अपनी दुकान, अब हर फ़ोन पर",
    title: "आपकी दुकान हर फ़ोन पर।",
    titleAccent: "ऑर्डर सीधे WhatsApp पर।",
    body: "अपने सामान, दाम और फ़ोटो एक आसान कैटलॉग में डालें। ग्राहक QR स्कैन करें, सामान चुनें, और पूरा ऑर्डर आपके WhatsApp पर आ जाए।",
    primary: "Free शुरू करें",
    secondary: "डेमो देखें",
    chips: ["Free प्लान", "ग्राहक को ऐप नहीं चाहिए", "कोई कमीशन नहीं"],
    invite: "अभी साइन-अप के लिए इनवाइट कोड चाहिए।",
    inviteLink: "हमसे कोड लें",
    qrCaption: "स्कैन करें, ऑर्डर करें",
    flow: {
      steps: ["QR स्कैन करें", "मेन्यू खुलता है", "सामान जोड़ें", "View दबाएँ", "WhatsApp पर भेजें"],
      camera: "QR पर कैमरा रखें",
      open: "दुकान खोलें",
      cartTitle: "आपका ऑर्डर",
      total: "कुल",
      send: "WhatsApp पर ऑर्डर भेजें",
      opening: "WhatsApp खुल रहा है…",
      powered: "Powered by",
    },
  },
  madeFor: {
    label: "हर दुकान के लिए",
    items: ["किराना स्टोर", "कैफ़े और रेस्टोरेंट", "ढाबा और टिफ़िन", "बेकरी और मिठाई", "सैलून और पार्लर", "बुटीक", "गिफ़्ट शॉप"],
  },
  pains: {
    eyebrow: "रोज़ की परेशानी",
    title: "अब भी WhatsApp पर मेनू की फ़ोटो भेजते हैं?",
    body: "ज़्यादातर लोकल ऑर्डर पहले से WhatsApp पर आते हैं। DigiDukan उन्हें साफ़, तेज़ और सही बनाता है।",
    beforeLabel: "आज",
    afterLabel: "DigiDukan के साथ",
    items: [
      { before: "हर ग्राहक को वही धुंधली मेनू फ़ोटो भेजना।", after: "एक लिंक में हर सामान, दाम और फ़ोटो। हमेशा अपडेट।" },
      { before: "“भैया, वो वाला भेज दो” जैसे ऑर्डर, जिनमें पाँच बार पूछना पड़े।", after: "ग्राहक आपकी लिस्ट से चुनता है, आपको सामान, मात्रा और टोटल मिलता है।" },
      { before: "दाम बदलते ही मेनू दोबारा छपवाना।", after: "डैशबोर्ड से दाम बदलें। QR वही रहता है।" },
    ],
  },
  how: {
    eyebrow: "शुरू करना आसान है",
    title: "तीन आसान कदम",
    body: "न वेबसाइट, न डेवलपर, न कोई ऐप इंस्टॉल।",
    steps: [
      { title: "दुकान सेट करें", body: "गाइडेड सेटअप में दुकान का नाम, WhatsApp नंबर, लोगो और रंग, फिर पहली कैटेगरी और सामान डालें।" },
      { title: "QR प्रिंट करें", body: "QR डाउनलोड करें, या A4 शीट पर 1, 4, 6 या 8 कार्ड प्रिंट करें — काउंटर, टेबल और बिल के लिए।" },
      { title: "WhatsApp पर ऑर्डर पाएं", body: "ग्राहक सामान जोड़कर भेजता है। आपको एक साफ़ मैसेज मिलता है — सामान, मात्रा और अनुमानित टोटल।" },
    ],
  },
  demo: {
    eyebrow: "ख़ुद आज़माएं",
    title: "देखिए, आपके ग्राहक को क्या दिखेगा",
    body: "कुछ सामान पर + दबाएं। WhatsApp मैसेज अपने आप बनता है — आपकी दुकान को ठीक यही मैसेज मिलता है।",
    tabs: { restaurant: "रेस्टोरेंट", boutique: "बुटीक", salon: "सैलून" },
    add: "जोड़ें",
    sample: "सैंपल दुकान",
    chatTitle: "WhatsApp पर ऑर्डर",
    chatEmpty: "ऑर्डर मैसेज देखने के लिए कोई सामान जोड़ें।",
    chatHint: "ग्राहक “Order on WhatsApp” दबाता है और यह मैसेज भेजने के लिए तैयार खुल जाता है।",
    send: "Order on WhatsApp",
    total: "अनुमानित टोटल",
    items: "सामान",
    reset: "साफ़ करें",
    note: "सैंपल दुकानें और दाम। आपकी दुकान में आपके अपने सामान, रंग और नंबर होंगे।",
  },
  features: {
    eyebrow: "क्या क्या मिलता है",
    title: "काउंटर के लिए बना।",
    titleAccent: "टेक टीम के लिए नहीं।",
    body: "लोकल दुकान में ऑर्डर लाने वाले आठ आसान टूल। WhatsApp भेज लेते हैं, तो DigiDukan भी चला लेंगे।",
    paidTag: "Paid",
    groups: [
      {
        title: "आपका कैटलॉग",
        items: [
          { title: "कैटेगरी और कलेक्शन", body: "सामान को कैटेगरी में रखें, और “Bestsellers” या “शादी सीज़न” जैसे कलेक्शन बनाएं।" },
          { title: "फ़ोटो, दाम और ऑफ़र", body: "पुराना दाम कटा हुआ दिखाएं, और सामान को Bestseller या Sold out मार्क करें।" },
          { title: "वेज / नॉन-वेज निशान", body: "खाने की दुकानों में हर डिश पर हरा और लाल निशान।" },
          { title: "सर्च", body: "ग्राहक आपकी लिस्ट में कोई भी सामान एक टैप में ढूंढे।" },
        ],
      },
      {
        title: "आपका दुकान पेज",
        items: [
          { title: "आपका ब्रांड", body: "आपका लोगो, कवर फ़ोटो और रंग, आपके अपने पेज और लिंक पर।" },
          { title: "खुला / बंद", body: "एक स्विच से ग्राहकों को बताएं कि दुकान बंद है।" },
          { title: "ऑफ़र बैनर", body: "“₹300 से ऊपर फ़्री डिलीवरी” जैसा ऑफ़र सेकंडों में ऊपर लगाएं।" },
          { title: "कॉल, रास्ता, शेयर", body: "एक टैप में कॉल करें, मैप खोलें या दुकान शेयर करें।" },
        ],
      },
    ],
  },
  owner: {
    eyebrow: "दुकान आपके कंट्रोल में",
    title: "मालिक के लिए एक आसान डैशबोर्ड",
    body: "सामान जोड़ें, दाम बदलें, दुकान बंद दिखाएं और नए QR कार्ड प्रिंट करें — सब एक जगह।",
    points: [
      "Paid प्लान में एक लॉगिन से 3 दुकानें चलाएं",
      "पिछले 7 और 30 दिन के व्यू, QR स्कैन और WhatsApp ऑर्डर देखें (Paid)",
      "दुकान का लिंक कभी भी बदलें — QR अपने आप नया बन जाता है",
    ],
    statsTitle: "एनालिटिक्स",
    statsRange: "पिछले 7 दिन",
    sample: "सैंपल डेटा",
    stats: ["दुकान व्यू", "QR स्कैन", "WhatsApp ऑर्डर", "कार्ट में जोड़े"],
    qrTitle: "QR Studio",
    qrBody: "प्रिंट के लिए तैयार A4 शीट",
    layouts: ["1 बड़ा", "4 मीडियम", "6 छोटे", "8 छोटे"],
  },
  pricing: {
    eyebrow: "साफ़ प्राइसिंग",
    title: "Free से शुरू करें। बढ़ें तो अपग्रेड करें।",
    body: "किसी भी प्लान में किसी ऑर्डर पर कोई कमीशन नहीं। ग्राहक आपको सीधे पैसे देता है, जैसे आज देता है।",
    free: {
      name: "Free",
      price: "₹0",
      per: "हमेशा",
      blurb: "ऑर्डर लेना शुरू करने के लिए छोटी दुकान को जो चाहिए।",
      points: ["1 दुकान", "25 सामान तक", "3 कैटेगरी, 2 कलेक्शन", "QR कोड + प्रिंट करने वाली QR शीट", "WhatsApp ऑर्डर", "पेज पर “Made with DigiDukan” बैज"],
      cta: "Free शुरू करें",
    },
    paid: {
      name: "Pro",
      price: "हमसे बात करें",
      per: "",
      blurb: "बड़े कैटलॉग वाली व्यस्त दुकानों के लिए।",
      badge: "बढ़ती दुकानों के लिए",
      points: ["3 दुकानें तक", "हर दुकान में 500 सामान तक", "अनलिमिटेड कैटेगरी और कलेक्शन", "एनालिटिक्स: व्यू, QR स्कैन, WhatsApp ऑर्डर", "DigiDukan बैज नहीं", "पूरी ब्रांडिंग"],
      cta: "Free शुरू करें, बाद में अपग्रेड",
    },
    footnote: "ऑनलाइन पेमेंट और डिलीवरी DigiDukan में नहीं है। आप WhatsApp पर ऑर्डर कन्फ़र्म करें और पैसे UPI या कैश से लें, जैसे हमेशा लेते हैं।",
  },
  faq: {
    eyebrow: "आपके सवाल",
    title: "दुकानदार अक्सर पूछते हैं",
    items: [
      { q: "क्या ग्राहक को कोई ऐप डाउनलोड करना होगा?", a: "नहीं। QR स्कैन करने या लिंक दबाने पर आपकी दुकान फ़ोन के ब्राउज़र में खुलती है। ऑर्डर ग्राहक के अपने WhatsApp से जाता है।" },
      { q: "नॉर्मल WhatsApp चलेगा या WhatsApp Business चाहिए?", a: "दोनों चलेंगे। ऑर्डर उसी WhatsApp नंबर पर आते हैं जो आप दुकान में डालते हैं।" },
      { q: "ऑर्डर कैसे मिलता है?", a: "एक WhatsApp मैसेज में — हर सामान, मात्रा, उसका टोटल, अनुमानित कुल रकम और ग्राहक का नोट। आप जवाब देकर कन्फ़र्म करते हैं, जैसे किसी भी चैट में।" },
      { q: "ग्राहक पैसे कैसे देगा? क्या डिलीवरी आप करते हैं?", a: "DigiDukan पेमेंट नहीं लेता और डिलीवरी नहीं करता। आप अपने तरीके से पैसे लें — UPI या कैश — और डिलीवर करें या पिकअप के लिए तैयार रखें।" },
      { q: "क्या आप ऑर्डर पर कमीशन लेते हैं?", a: "नहीं। ऑर्डर सीधे ग्राहक से आपके पास आता है। हम कोई हिस्सा नहीं लेते।" },
      { q: "क्या मुझे वेबसाइट चाहिए?", a: "नहीं। आपको अपना दुकान पेज और लिंक मिलता है, साथ में उसका QR कोड।" },
      { q: "Free प्लान में क्या मिलता है?", a: "1 दुकान, 25 सामान तक, 3 कैटेगरी और 2 कलेक्शन, आपका QR कोड और WhatsApp ऑर्डर। पेज पर छोटा “Made with DigiDukan” बैज दिखता है।" },
      { q: "क्या बाद में दाम बदल सकते हैं?", a: "हाँ, कभी भी डैशबोर्ड से। बदलाव तुरंत आपके पेज पर दिखते हैं, और छपा हुआ QR काम करता रहता है।" },
      { q: "इनवाइट कोड क्यों चाहिए?", a: "अभी साइन-अप सिर्फ़ इनवाइट से है। हमसे कोड लें, हम आपकी दुकान लाइव करने में मदद करेंगे।" },
    ],
  },
  final: {
    eyebrow: "आज ही शुरू करें",
    title: "आपकी दुकान आज ही पहला WhatsApp ऑर्डर ले सकती है।",
    body: "कैटलॉग बनाएं, काउंटर पर QR लगाएं, और ग्राहकों को आसानी से ऑर्डर करने दें।",
    primary: "Free शुरू करें",
    secondary: "लॉगिन",
  },
  footer: {
    tagline: "लोकल दुकानों के लिए डिजिटल दुकान। QR कैटलॉग, WhatsApp ऑर्डर।",
    product: "प्रोडक्ट",
    account: "अकाउंट",
    rights: "सर्वाधिकार सुरक्षित।",
    chat: "WhatsApp पर बात करें",
    more: "Innovgeist के और प्रोडक्ट",
    moreBody: "इसी टीम के बनाए दूसरे प्रोडक्ट।",
    by: "A product by",
    made: "भारत में बना, आपके आस-पास की दुकानों के लिए।",
    products: [
      { name: "Innovgeist", href: "https://innovgeist.com", body: "बढ़ते बिज़नेस के लिए ऑटोमेशन और सॉफ़्टवेयर" },
      { name: "Innovgeist Websites", href: "https://web.innovgeist.com", body: "लोकल बिज़नेस के लिए तैयार वेबसाइट" },
      { name: "Rakhi Sathi", href: "https://rakhisathi.innovgeist.com", body: "मिनटों में डिजिटल राखी कार्ड भेजें" },
      { name: "Acaera", href: "https://acaera.in", body: "कॉलेजों के लिए NBA accreditation की तैयारी" },
      { name: "Invoice Studio", href: "https://invoice.innovgeist.com", body: "छोटे बिज़नेस के लिए फ़्री इनवॉइस मेकर" },
      { name: "SEO Engine", href: "https://github.com/replyre/seo-tool", body: "वेबसाइट SEO ऑडिट, ओपन-सोर्स" },
    ],
  },
};

export const homeCopy: Record<HomeLanguage, HomeCopy> = { en, hi };
