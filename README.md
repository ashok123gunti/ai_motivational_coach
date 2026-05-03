# 🔥 AI Motivational Coach

An AI-powered motivational chatbot web app built with **Node.js**, **Express.js**, and **Groq API (Llama 3)**. Users enter their mood or situation and instantly receive personalised motivational messages in 4 different tones.

---

## 🌐 Live Demo
> Coming soon — deploy on Render to get your live link!

---

## ✨ Features

- 💬 **AI-Powered Responses** — Uses Groq API (Llama 3.3) to generate personalised motivation
- 🎭 **4 Tone Modes** — Motivational 💪, Calm 🌊, Aggressive 🔥, Friendly 😊
- 📜 **Session History** — Tracks your last 10 motivational sessions
- ⌨️ **Keyboard Shortcut** — Press Ctrl+Enter to submit quickly
- 📱 **Responsive Design** — Works seamlessly on mobile and desktop
- 🔐 **Secure API Key Handling** — Keys stored in environment variables, never exposed
- 🚀 **Render Ready** — Includes Procfile for one-click cloud deployment

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| AI Model | Groq API — Llama 3.3 70B |
| Frontend | HTML, CSS, JavaScript |
| Deployment | Render.com |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- Free Groq API Key → get one at https://console.groq.com

### Installation

```bash
# Clone the repository
git clone https://github.com/ashok123gunti/ai-motivational-coach.git
cd ai-motivational-coach

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Open .env and add your Groq API key

# Run the app
npm start
```

Then open your browser at `http://localhost:3000` 🎉

---

## 🔑 Environment Variables

Create a `.env` file in the root folder:

```
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
```

> Get your free Groq API key at: https://console.groq.com/keys

---

## 🌐 Deployment on Render

1. Push this repo to GitHub
2. Go to https://render.com → **New** → **Web Service**
3. Connect your GitHub repo
4. Set the following:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Add Environment Variable:
   - Key: `GROQ_API_KEY`
   - Value: your Groq API key
6. Click **Deploy** — live in 5 minutes! ✅

---

## 📁 Project Structure

```
ai-motivational-coach/
├── server.js           # Express backend + Groq API integration
├── package.json        # Project dependencies
├── Procfile            # Render deployment config
├── .env.example        # Environment variables template
├── .gitignore          # Ignores node_modules and .env
├── README.md           # Project documentation
└── public/
    └── index.html      # Frontend UI (HTML + CSS + JS)
```

---

## 💡 How It Works

1. User types their situation or mood into the text box
2. User selects a tone (Motivational, Calm, Aggressive, or Friendly)
3. The request is sent to the Express backend
4. Backend calls Groq API with a tailored system prompt based on the tone
5. Groq's Llama 3.3 model generates a personalised motivational message
6. Response is displayed on screen and saved to session history

---

## 👨‍💻 Author

**Gunti Ashok**
- GitHub: [@ashok123gunti](https://github.com/ashok123gunti)
- LinkedIn: [gunti-ashok](https://www.linkedin.com/in/gunti-ashok-34b400291/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
