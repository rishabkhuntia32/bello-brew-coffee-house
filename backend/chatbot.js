
const cafeInfo = require("./knowledge");

const typoMap = {
  codfe: "coffee", cofee: "coffee", coffe: "coffee", coffeee: "coffee",
  krowng: "croissant", croisont: "croissant", croisant: "croissant",
  capuccino: "cappuccino", cappucino: "cappuccino",
  chocklate: "chocolate", choclate: "chocolate",
  sandwitch: "sandwich", wich: "which", wht: "what",
  whre: "where", opn: "open", closs: "close",
  prce: "price", pric: "price", menue: "menu",
  vegiterian: "vegetarian", alergy: "allergy",
  alergies: "allergies", thnks: "thanks",
  thx: "thanks", plz: "please", reccomend: "recommend"
};

function normalise(value = "") {
  return String(value).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ").trim()
    .split(" ").filter(Boolean)
    .map(word => typoMap[word] || word);
}

function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;

    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        prev + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      prev = old;
    }
  }

  return row[b.length];
}

const vocabulary = [...new Set([
  ...cafeInfo.faq.flatMap(f => normalise(f.question)),
  ...cafeInfo.menu.flatMap(m => normalise(m.name + " " + m.category)),
  "coffee", "croissant", "price", "hours", "opening",
  "closing", "vegan", "gluten", "dairy", "allergen",
  "wifi", "wireless", "seating", "charging", "delivery",
  "takeaway", "reservation", "payment", "recommend",
  "suggest", "cheapest", "dessert", "tea", "sandwich",
  "brownie", "cold", "strong", "sweet", "milk"
])];

function correctTokens(tokens) {
  const protectedWords = new Set([
    "hello", "hey", "hi", "good", "morning",
    "afternoon", "evening", "thanks", "thank",
    "please", "bello", "you", "your"
  ]);

  return tokens.map(token => {
    if (token.length < 4 || protectedWords.has(token) ||
        vocabulary.includes(token)) return token;

    let best = token;
    let score = Infinity;

    for (const candidate of vocabulary) {
      if (Math.abs(candidate.length - token.length) > 2) continue;

      const distance = editDistance(token, candidate);

      if (distance < score) {
        score = distance;
        best = candidate;
      }
    }

    return score <= (token.length >= 7 ? 2 : 1) ? best : token;
  });
}

// Avoid repeating the same response variant consecutively.
const lastChoice = new Map();

function choose(list, group = "general") {
  if (!list.length) return "";
  if (list.length === 1) return list[0];

  let index = Math.floor(Math.random() * list.length);

  if (lastChoice.has(group) && index === lastChoice.get(group)) {
    index = (index + 1) % list.length;
  }

  lastChoice.set(group, index);
  return list[index];
}

const answerVariants = {
  greeting: [
    "Hey! Welcome to Bello Brew. ☕ What can I help you find today?",
    "Hello there! Lovely to have you here. Are you thinking coffee, food or just browsing?",
    "Hi! I'm Ask Bello. Tell me what you're in the mood for!",
    "Hey, coffee friend! What can I help you discover today?"
  ],

  hours: [
    "We're open Monday–Thursday and Sunday from 9 AM to 9 PM. On Friday and Saturday, we're open until 10 PM. ☕",
    "Planning a visit? Our hours are 9 AM–9 PM Monday–Thursday and Sunday, and 9 AM–10 PM Friday and Saturday.",
    "You can drop by from 9 AM every day. We close at 9 PM most days, and at 10 PM on Fridays and Saturdays.",
    "Here's our timing: 9 AM–9 PM Monday–Thursday and Sunday; 9 AM–10 PM Friday and Saturday."
  ],

  coffee: [
    "For coffee, we have Bello House Cappuccino ₹180, Velvet Flat White ₹190 and Slow Drip Cold Brew ₹210. Any of those catch your eye?",
    "Coffee sounds good! Explore Bello House Cappuccino ₹180, Velvet Flat White ₹190 or Slow Drip Cold Brew ₹210.",
    "Fancy something warm or chilled? Our coffee choices are Bello House Cappuccino, Velvet Flat White and Slow Drip Cold Brew.",
    "Here's our coffee line-up! I can help you choose something that suits your taste."
  ],

  menu: [
    "Absolutely! Let's find you something tasty. Here's a look at our menu:",
    "Happy to help! Have a look at these options:",
    "Of course! Here are some choices from our demo menu:",
    "Let's find your next favourite. Here's what's listed:"
  ],

  bakery: [
    "Something from the bakery sounds lovely! Here's what we have:",
    "A little treat can make the day better. Our bakery options are:",
    "If you're in the mood for a bake, these are our options:",
    "Of course! Here's the bakery selection:"
  ]
};

const friendlyOpeners = [
  "Of course! ",
  "Absolutely! ",
  "Good question. ",
  "Happy to help! ",
  "Sure thing. ",
  "You got it! ",
  "I'd be happy to help. "
];

const compliments = [
  "Lovely taste! ",
  "Nice choice! ",
  "That sounds like a great pick! ",
  "I like the way you're choosing! ",
  "You've got good taste! "
];

const friendlyClosers = [
  " Would you like to know anything else?",
  " Want me to help you explore another option?",
  " Is there anything else you're curious about?",
  " I can help with the menu or café details too."
];

function faqAnswer(questionIncludes) {
  const item = cafeInfo.faq.find(f =>
    normalise(f.question).join(" ").includes(questionIncludes)
  );

  return item ? item.answer : null;
}

function suggestionsFor(intent) {
  const map = {
    greeting: [
      "Show me the coffee menu", "What can I eat?",
      "What time do you close?", "Do you have Wi-Fi?"
    ],
    coffee: [
      "Which coffee is cheapest?", "Do you serve cold coffee?",
      "What bakery items do you have?", "Show me tea options"
    ],
    menu: [
      "Show me coffee options", "What desserts do you serve?",
      "Do you have vegetarian food?", "What is the cheapest item?"
    ],
    hours: [
      "Are you open on Sunday?", "Where are you located?",
      "Do you offer takeaway?", "Do you have indoor seating?"
    ],
    bakery: [
      "What coffee goes well with it?", "What desserts do you serve?",
      "Show me the full menu", "Do you offer takeaway?"
    ],
    location: [
      "What are your opening hours?", "Do you have indoor seating?",
      "Is Wi-Fi available?", "Can I work from the café?"
    ],
    facilities: [
      "Do you have charging points?", "Is air conditioning available?",
      "Can I work there?", "Where are you located?"
    ],
    dietary: [
      "Do you have vegan options?", "Do you offer gluten-free food?",
      "Are your products dairy-free?", "Can I ask about allergens?"
    ],
    fallback: [
      "Show me the coffee menu", "What are your opening hours?",
      "Do you offer takeaway?", "What food do you serve?"
    ]
  };

  return map[intent] || map.fallback;
}

function detectIntent(tokens) {
  const t = tokens.join(" ");

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(t))
    return "greeting";

  if (/(thank|thanks|thx|appreciate)/.test(t)) return "thanks";
  if (/(hour|open|close|closing|timing)/.test(t)) return "hours";
  if (/(where|location|address|located)/.test(t)) return "location";
  if (/(vegan|vegetarian|gluten|dairy|allergen|allergy|ingredient)/.test(t))
    return "dietary";
  if (/(wifi|wi fi|internet|charging|air condition|indoor seating|facility)/.test(t))
    return "facilities";
  if (/(croissant|muffin|brownie|bakery|dessert|pastry|cake)/.test(t))
    return "bakery";
  if (/(coffee|cappuccino|latte|espresso|cold brew)/.test(t))
    return "coffee";
  if (/(menu|food|drink|beverage|sandwich|fries|price|cost|cheap|recommend|suggest|order)/.test(t))
    return "menu";
  if (/(takeaway|take away|pickup|pick up)/.test(t)) return "takeaway";
  if (/(reserve|reservation|table)/.test(t)) return "reservation";
  if (/(payment|pay|upi|card)/.test(t)) return "payment";
  if (/(delivery|deliver|home)/.test(t)) return "delivery";

  return "faq";
}

function recommendItems(tokens) {
  const all = cafeInfo.menu;

  const wantsTea = tokens.includes("tea");
  const wantsCold = tokens.some(t =>
    ["cold", "iced", "refreshing"].includes(t)
  );
  const wantsSweet = tokens.some(t =>
    ["sweet", "dessert", "chocolate", "bakery"].includes(t)
  );
  const wantsStrong = tokens.some(t =>
    ["strong", "bold", "intense"].includes(t)
  );

  let list = all.filter(item => {
    const name = String(item.name || "").toLowerCase();
    const category = String(item.category || "").toLowerCase();

    if (wantsTea) return category.includes("tea") || name.includes("tea");
    if (wantsCold) return /cold|iced/i.test(name);
    if (wantsSweet) return category.includes("bakery") ||
      /chocolate|muffin|brownie|croissant/i.test(name);
    if (wantsStrong) return /americano|espresso|cold brew/i.test(name);

    return category.includes("coffee");
  });

  if (!list.length) list = all.slice(0, 4);

  return list.slice(0, 5)
    .map(i => `${i.name} — ₹${i.price}`).join("\n");
}

function findAnswer(message, history = []) {
  const raw = String(message || "").trim();

  if (!raw) {
    return {
      reply: "I'm here! What would you like to know about Bello Brew?",
      suggestions: suggestionsFor("fallback"),
      intent: "fallback"
    };
  }

  const tokens = correctTokens(normalise(raw));
  const text = tokens.join(" ");
  const intent = detectIntent(tokens);

  const previousAssistant = Array.isArray(history)
    ? [...history].reverse().find(m =>
        m && m.role === "assistant" && typeof m.content === "string"
      )
    : null;

  if (intent === "thanks") {
    return {
      reply: choose([
        "You're very welcome! ☕ Happy to help.",
        "Anytime! Hope you find something lovely at Bello Brew.",
        "My pleasure! Let me know if you'd like to explore the menu.",
        "You're welcome — that's what I'm here for!"
      ], "thanks"),
      suggestions: suggestionsFor("fallback"),
      intent: "thanks"
    };
  }

  // Remember the last item mentioned for simple price follow-ups.
  const isPriceFollowup = /(how much|what.*price|price.*what|cost|how expensive)/.test(text);

  if (isPriceFollowup && previousAssistant) {
    const mentioned = cafeInfo.menu.find(item =>
      previousAssistant.content.toLowerCase().includes(item.name.toLowerCase())
    );

    if (mentioned) {
      return {
        reply: choose([
          `${mentioned.name} is ₹${mentioned.price}. Would you like to know anything else about it?`,
          `That one is ₹${mentioned.price} — ${mentioned.name}.`,
          `The price for ${mentioned.name} is ₹${mentioned.price}. ☕`,
          `${mentioned.name} comes to ₹${mentioned.price}.`
        ], "price"),
        suggestions: suggestionsFor("menu"),
        intent: "menu"
      };
    }
  }

  let reply = "";

  if (intent === "greeting") {
    reply = choose(answerVariants.greeting, "greeting");

  } else if (intent === "hours") {
    reply = choose(answerVariants.hours, "hours");

  } else if (intent === "coffee") {
    const preferences = [
      "cold", "iced", "refreshing", "strong",
      "bold", "sweet", "chocolate", "tea"
    ];

    if (tokens.some(t => preferences.includes(t))) {
      reply = "Based on what you're looking for, here are the closest options listed on our menu:\n" +
        recommendItems(tokens);
    } else {
      reply = choose(answerVariants.coffee, "coffee");
    }

  } else if (intent === "menu") {
    reply = choose(answerVariants.menu, "menu") + "\n" +
      recommendItems(tokens);

  } else if (intent === "bakery") {
    reply = choose(answerVariants.bakery, "bakery") + "\n" +
      cafeInfo.menu
        .filter(i => String(i.category).toLowerCase().includes("bakery"))
        .map(i => `${i.name} — ₹${i.price}`).join("\n");

  } else if (intent === "location") {
    reply = faqAnswer("where are you located") || cafeInfo.location;

  } else if (intent === "facilities") {
    const found = cafeInfo.faq.filter(f =>
      /(wifi|indoor seating|charging points|air conditioning|work at the café)/i.test(f.question)
    );

    reply = found.map(f => f.answer).join(" ");

  } else if (intent === "dietary") {
    const match = cafeInfo.faq.find(f => {
      const q = normalise(f.question).join(" ");

      return (tokens.includes("vegan") && q.includes("vegan")) ||
        (tokens.includes("vegetarian") && q.includes("vegetarian")) ||
        (tokens.includes("gluten") && q.includes("gluten")) ||
        (tokens.includes("dairy") && q.includes("dairy")) ||
        ((tokens.includes("allergen") || tokens.includes("allergy")) &&
          q.includes("allergen"));
    });

    reply = match
      ? match.answer
      : "I don't have verified ingredient details for that. Please check with café staff before ordering.";

  } else if (intent === "takeaway") {
    reply = faqAnswer("offer takeaway") ||
      "Takeaway is available in our demo setup.";

  } else if (intent === "reservation") {
    reply = faqAnswer("reserve a table") ||
      "Table reservations aren't enabled in this demo.";

  } else if (intent === "payment") {
    reply = faqAnswer("accept online payments") ||
      "Online payment isn't enabled in this demo.";

  } else if (intent === "delivery") {
    reply = faqAnswer("provide home delivery") ||
      "Home delivery isn't enabled in this demo.";

  } else {
    let best = null;
    let bestScore = 0;

    for (const faq of cafeInfo.faq) {
      const qTokens = correctTokens(normalise(faq.question));
      const overlap = tokens.filter(t =>
        qTokens.includes(t) && t.length > 2
      ).length;

      const score = overlap /
        Math.max(2, Math.min(tokens.length, qTokens.length));

      if (score > bestScore) {
        bestScore = score;
        best = faq;
      }
    }

    if (best && bestScore >= 0.28) {
      reply = best.answer;
    } else {
      reply = choose([
        "I might have missed what you meant. I can help with our menu, coffee, bakery items, opening hours, facilities, takeaway and dietary information. What would you like to know?",
        "Hmm, I didn't quite catch that. Are you curious about the menu, our coffee, opening hours or café facilities?",
        "Let me try that again with you. I can answer questions about coffee, food, timings, facilities and services at Bello Brew."
      ], "fallback");
    }
  }

  // Add friendly language occasionally, not mechanically to every answer.
  const knownAnswer = reply &&
    !/might have missed|didn't quite catch|don't have verified/i.test(reply);

  if (knownAnswer &&
      !["greeting", "hours", "coffee", "thanks"].includes(intent) &&
      Math.random() < 0.4) {
    const opener = tokens.some(t =>
      ["great", "good", "lovely", "nice", "perfect"].includes(t)
    )
      ? choose(compliments, "compliments")
      : choose(friendlyOpeners, "openers");

    reply = opener + reply;
  }

  if (knownAnswer &&
      !["greeting", "thanks"].includes(intent) &&
      Math.random() < 0.25) {
    reply += choose(friendlyClosers, "closers");
  }

  return {
    reply,
    suggestions: suggestionsFor(intent),
    intent
  };
}

module.exports = { findAnswer, normalise, correctTokens };
