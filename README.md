# ☕ Bello Brew Coffee House
### An AI-Assisted Interactive Café Website

<p align="center">
  A modern café-themed website combining elegant design, interactive functionality, and AI-powered chatbot assistance.
</p>

<p align="center">
  <a href="https://bello-brew-coffee-house-1.onrender.com">🌐 Live Website</a> |
  <a href="https://github.com/rishabhkhuntia32/bello-brew-coffee-house">💻 GitHub Repository</a>
</p>

---

## 📌 About the Project

**Bello Brew Coffee House** is an interactive café-themed website developed as an AI-assisted web development project.

The project focuses on creating an engaging digital café experience through a visually appealing interface, interactive menu, shopping cart functionality, and an integrated AI-assisted chatbot named **Ask Bello**.

AI tools were incorporated throughout different stages of development, including planning, design research, visual asset generation, frontend development, chatbot implementation, debugging, and deployment.

The website combines frontend technologies with a Node.js and Express.js backend, including Google Gemini API integration, to deliver an interactive user experience.

## 🎯 Project Objectives

- Develop a modern and responsive café website.
- Create an attractive and consistent visual identity.
- Provide an organised and interactive digital menu.
- Implement shopping cart functionality.
- Integrate an AI-assisted chatbot using the Gemini API.
- Provide fallback chatbot responses when AI services are unavailable.
- Explore practical applications of AI tools in website development.
- Deploy the completed website online.

## ✨ Key Features

### 1. Modern User Interface
- Premium café-inspired design.
- Burgundy, cream, and espresso-brown colour palette.
- Responsive navigation.
- Hero section with image slider.
- Caramel-themed welcome section with rotating slides.
- Consistent visual styling.

### 2. Café Information Sections
- About and story section.
- Interactive menu.
- Image gallery.
- Café locations.
- Membership section.

### 3. Interactive Menu
- Menu category filtering.
- Organised menu presentation.
- Add-to-cart functionality.

### 4. Shopping Cart
- Add and remove menu items.
- Increase and decrease item quantities.
- Automatic subtotal calculation.
- Cart data persistence using localStorage.
- Demo checkout functionality.

### 5. Ask Bello – AI-Assisted Chatbot

Ask Bello is an integrated chatbot designed to help visitors with café-related questions.

Key capabilities include:

- Gemini API integration for AI-generated responses.
- Backend processing through Node.js and Express.js.
- Café-related question answering.
- Rule-based fallback responses when Gemini is unavailable.
- Predefined FAQ knowledge base.
- Keyword matching and fuzzy matching for supported queries.
- Conversational response handling.

**How it works:**

1. A visitor sends a message through the Ask Bello interface.
2. The frontend sends the message to the backend API.
3. The backend attempts to generate a response using the Google Gemini API.
4. If Gemini is unavailable or the request fails, the chatbot uses its rule-based fallback system.
5. The generated or fallback response is returned to the website and displayed to the visitor.

This combination helps maintain chatbot functionality even when the external AI service cannot respond.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, animations and responsive layouts |
| JavaScript | Interactive functionality |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| Google Gemini API | AI-generated chatbot responses |
| localStorage | Shopping cart data persistence |
| GitHub | Source code management |
| Render | Website deployment |

## 🤖 AI Tools and Their Contributions

AI tools were used at different stages of the development process.

| AI Tool | Contribution |
|---|---|
| Claude | Reference website research and design inspiration |
| Gemini | Visual asset generation and Gemini API integration for chatbot responses |
| ChatGPT | Website planning, development assistance, chatbot implementation, debugging and deployment assistance |
| Antigravity | Animations, transitions and visual effects |

AI-generated suggestions and outputs were evaluated and adapted during the development process.

## ⚙️ System Architecture

The project uses a frontend and backend structure.

**Frontend:**
- Developed using HTML, CSS and JavaScript.
- Handles the website interface and user interactions.
- Sends chatbot messages to the backend API.

**Backend:**
- Developed using Node.js and Express.js.
- Handles the chatbot API requests.
- Integrates with the Google Gemini API.
- Provides rule-based fallback responses if Gemini is unavailable.

**Architecture Overview:**

```text
             USER
               |
               v
      BELLO BREW WEBSITE
           (Frontend)
               |
               v
          BACKEND API
       (Node.js + Express)
               |
               v
       GEMINI API REQUEST
               |
         +-----+-----+
         |           |
         v           v
    Gemini AI    Fallback System
    Response     (Rule-Based)
         |           |
         +-----+-----+
               |
               v
        API RESPONSE
               |
               v
       ASK BELLO CHATBOT
               |
               v
             USER
```

## 🔐 Gemini API Configuration

The Gemini API key is stored as an environment variable on the backend rather than being exposed in the frontend source code.

For local backend development:

1. Configure the required Gemini API key in the backend environment.
2. Keep private credentials inside the `.env` file.
3. Ensure `.env` is excluded from Git using `.gitignore`.
4. Configure the corresponding environment variable in Render for deployment.

**Important:** Never upload API keys or private credentials to a public GitHub repository.

## 🌐 Live Deployment

The project is deployed using Render.

- **Frontend:** https://bello-brew-coffee-house-1.onrender.com
- **Backend:** https://bello-brew-coffee-house.onrender.com

The frontend and backend are deployed separately and connected through the configured backend API.

## 🚀 Future Improvements

The project can be extended with additional functionality, including:

- Expanding the AI chatbot's knowledge and conversational capabilities.
- Database integration for menu and order management.
- Real payment gateway integration.
- Customer registration and login.
- Admin dashboard for managing website content.
- Order tracking and management.

These are proposed improvements and are not currently implemented features.

## 🎓 Project Learning Outcomes

Through this project, we gained practical experience in:

- AI-assisted website development.
- Frontend design and implementation.
- JavaScript-based interactive functionality.
- Backend development using Node.js and Express.js.
- Gemini API integration.
- Chatbot logic and fallback system implementation.
- API communication and request handling.
- Debugging and testing.
- GitHub-based source code management.
- Website deployment and publishing.
- Evaluating and verifying AI-generated outputs.

## 👥 Project Team

**Project:** Bello Brew Coffee House

Developed as a collaborative university project.

## 📄 Project Disclaimer

Bello Brew Coffee House is an academic demonstration project developed for educational purposes. Certain website functionalities, including checkout, are demonstrations and should not be considered a fully operational commercial café ordering system.

---

<p align="center">
  **Bello Brew Coffee House** ☕

  *Brewing Ideas into Digital Experiences.*
</p>