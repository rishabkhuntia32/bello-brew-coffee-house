
const cafeInfo = {
    name: "Bello Brew Coffee House",

    openingHours: {
        Monday: "9:00 AM - 9:00 PM",
        Tuesday: "9:00 AM - 9:00 PM",
        Wednesday: "9:00 AM - 9:00 PM",
        Thursday: "9:00 AM - 9:00 PM",
        Friday: "9:00 AM - 10:00 PM",
        Saturday: "9:00 AM - 10:00 PM",
        Sunday: "9:00 AM - 9:00 PM"
    },

    location: "Demo location - Dehradun, Uttarakhand",

    facilities: [
        "Free Wi-Fi",
        "Indoor seating",
        "Takeaway available",
        "Charging points",
        "Air-conditioned seating"
    ],

    menu: [
        { name: "Cappuccino", category: "Coffee", price: 160, vegan: false, description: "Espresso with steamed milk and foam" },
        { name: "Americano", category: "Coffee", price: 130, vegan: true, description: "Espresso with hot water" },
        { name: "Cold Coffee", category: "Coffee", price: 190, vegan: false, description: "Chilled creamy coffee" },
        { name: "Cafe Latte", category: "Coffee", price: 170, vegan: false, description: "Espresso with steamed milk" },
        { name: "Mocha", category: "Coffee", price: 200, vegan: false, description: "Coffee blended with chocolate and milk" },
        { name: "Hot Chocolate", category: "Beverages", price: 180, vegan: false, description: "Rich chocolate drink" },
        { name: "Green Tea", category: "Tea", price: 110, vegan: true, description: "Light refreshing green tea" },
        { name: "Blueberry Muffin", category: "Bakery", price: 120, vegan: false, description: "Soft blueberry muffin" },
        { name: "Chocolate Brownie", category: "Bakery", price: 140, vegan: false, description: "Rich chocolate brownie" },
        { name: "Butter Croissant", category: "Bakery", price: 130, vegan: false, description: "Flaky buttery pastry" },
        { name: "Veg Sandwich", category: "Kitchen", price: 180, vegan: false, description: "Grilled vegetable sandwich" },
        { name: "French Fries", category: "Kitchen", price: 120, vegan: true, description: "Crispy salted fries" }
    ],

    faq: [
        {
            question: "What are your opening hours?",
            answer: "We are open Monday to Thursday and Sunday from 9 AM to 9 PM. On Friday and Saturday, we are open until 10 PM."
        },
        {
            question: "Where are you located?",
            answer: "Bello Brew is a demo café located in Dehradun, Uttarakhand. A verified street address has not been provided."
        },
        {
            question: "Are you open on Sundays?",
            answer: "Yes! We are open on Sundays from 9 AM to 9 PM."
        },
        {
            question: "Do you offer takeaway?",
            answer: "Yes, takeaway is available at Bello Brew."
        },
        {
            question: "Do you have free Wi-Fi?",
            answer: "Yes, free Wi-Fi is available for customers."
        },
        {
            question: "What coffee options do you have?",
            answer: "We serve Cappuccino, Americano, Cold Coffee, Cafe Latte and Mocha."
        },
        {
            question: "What is the cheapest coffee?",
            answer: "Americano is our cheapest coffee option at ₹130."
        },
        {
            question: "How much does a cappuccino cost?",
            answer: "A Cappuccino costs ₹160."
        },
        {
            question: "Do you serve cold coffee?",
            answer: "Yes! Our Cold Coffee costs ₹190."
        },
        {
            question: "Do you serve tea?",
            answer: "Yes, we offer Green Tea for ₹110."
        },
        {
            question: "Do you have bakery items?",
            answer: "Yes! We offer Blueberry Muffins, Chocolate Brownies and Butter Croissants."
        },
        {
            question: "Do you serve sandwiches?",
            answer: "Yes, our Veg Sandwich costs ₹180."
        },
        {
            question: "Do you have vegan options?",
            answer: "Our menu labels Americano, Green Tea and French Fries as vegan. Please confirm preparation details with staff before ordering."
        },
        {
            question: "Do you offer gluten-free food?",
            answer: "We do not currently have verified gluten-free information. Please ask café staff before ordering."
        },
        {
            question: "Are your products dairy-free?",
            answer: "Dairy-free availability has not been verified. Please contact café staff for ingredient information."
        },
        {
            question: "Do you provide allergen information?",
            answer: "Please ask café staff about allergens and ingredients before placing an order."
        },
        {
            question: "Do you have indoor seating?",
            answer: "Yes, indoor seating is available."
        },
        {
            question: "Do you have charging points?",
            answer: "Yes, charging points are available for customers."
        },
        {
            question: "Is air conditioning available?",
            answer: "Yes, our indoor seating area is air-conditioned."
        },
        {
            question: "Can I sit and work at the café?",
            answer: "Yes! You can enjoy our indoor seating and free Wi-Fi while working."
        },
        {
            question: "Can I place an order for takeaway?",
            answer: "Yes, takeaway orders are supported in our demo café setup."
        },
        {
            question: "Can I reserve a table?",
            answer: "Table reservations are not currently supported in this prototype."
        },
        {
            question: "Do you accept online payments?",
            answer: "Online payment functionality is not currently available in this prototype."
        },
        {
            question: "Do you provide home delivery?",
            answer: "Home delivery is not currently available in this prototype."
        },
        {
            question: "What is Bello Brew?",
            answer: "Bello Brew is a coffee house concept offering coffee, tea, bakery items and light meals."
        },
        {
            question: "What is your speciality?",
            answer: "We focus on coffee, refreshing beverages, bakery treats and a comfortable café atmosphere."
        },
        {
            question: "Is Bello Brew family friendly?",
            answer: "Bello Brew is designed as a welcoming café concept. Specific child-friendly facilities have not been verified."
        },
        {
            question: "Do you have vegetarian food?",
            answer: "Yes, our menu includes Veg Sandwich, French Fries and vegetarian bakery options. Please confirm ingredients with staff."
        },
        {
            question: "What desserts do you serve?",
            answer: "We offer Chocolate Brownies for ₹140 and Blueberry Muffins for ₹120."
        },
        {
            question: "How can I contact Bello Brew?",
            answer: "Contact details have not been configured in this demo prototype."
        }
    ]
};

module.exports = cafeInfo;
