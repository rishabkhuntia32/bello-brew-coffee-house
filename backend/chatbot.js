
const cafeInfo = require("./knowledge");

// Normalise customer messages
function normalise(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .trim();
}

// Find the best matching FAQ
function findAnswer(message) {
    const input = normalise(message);

    if (!input) {
        return "Please type a question so I can help you!";
    }

    // Greeting detection
    if (/^(hi|hello|hey|good morning|good evening)$/.test(input)) {
        return "Hello! Welcome to Bello Brew Coffee House. How can I help you today?";
    }

    // Opening hours
    if (
        input.includes("hour") ||
        input.includes("open") ||
        input.includes("close") ||
        input.includes("closing") ||
        input.includes("timing")
    ) {
        return cafeInfo.faq[0].answer;
    }

    // Menu questions
    if (
        input.includes("menu") ||
        input.includes("coffee") ||
        input.includes("price") ||
        input.includes("food") ||
        input.includes("drink")
    ) {
        const items = cafeInfo.menu
            .map(item => `${item.name} - ₹${item.price}`)
            .join("\n");

        return "Here's our menu:\n" + items;
    }

    // Vegan questions
    if (input.includes("vegan")) {
        return cafeInfo.faq.find(item =>
            item.question.toLowerCase().includes("vegan")
        ).answer;
    }

    // Location
    if (
        input.includes("where") ||
        input.includes("location") ||
        input.includes("address")
    ) {
        return cafeInfo.faq[1].answer;
    }

    // Search FAQ using matching keywords
    const words = input.split(/\s+/);

    let bestMatch = null;
    let highestScore = 0;

    for (const faq of cafeInfo.faq) {
        const question = normalise(faq.question);
        const keywords = question.split(/\s+/);

        const score = words.filter(word =>
            word.length > 2 && keywords.includes(word)
        ).length;

        if (score > highestScore) {
            highestScore = score;
            bestMatch = faq;
        }
    }

    if (bestMatch && highestScore >= 2) {
        return bestMatch.answer;
    }

    return "I'm sorry, I don't have verified information about that. Please ask our café staff for assistance!";
}

module.exports = { findAnswer };
