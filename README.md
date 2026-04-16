# 🎙️ VoiceAble — Voice AI for Accessibility & Societal Impact

> **HackBLR 2026 · PS-3 · Built with Vapi + Qdrant**

[![Vapi](https://img.shields.io/badge/Voice%20AI-Vapi-blue)](https://vapi.ai)
[![Qdrant](https://img.shields.io/badge/Vector%20DB-Qdrant-purple)](https://qdrant.tech)
[![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-cyan)](https://vitejs.dev)

---

## 🌟 Problem Statement

India has **300M+ disabled**, **120M+ elderly**, and **250M+ low-literacy** citizens who face massive barriers. **VoiceAble** bridges this gap with a voice-first AI agent.

---

## 🚀 Features

| Feature | Technology | Description |
|---------|-----------|-------------|
| 🎙️ Voice Agent | **Vapi** | Natural voice conversations in 4 Indian languages |
| 🔍 Semantic Search | **Qdrant** | Vector search across govt schemes & resources |
| 🆘 Emergency SOS | Vapi + Qdrant | Voice-triggered emergency with auto-contact lookup |
| 🌐 Multilingual | GPT-4o | English, Hindi, Kannada, Tamil |
| ♿ WCAG AA | React | Full screen reader & keyboard navigation |

---

## 🏗️ Architecture

```
User (Voice) → Vapi (STT) → GPT-4o (LLM) → Qdrant (Vector Search) → Vapi (TTS) → User
```

---

## 📦 Setup

```bash
# 1. Install
npm install

# 2. Configure
cp .env.example .env
# Edit .env with your Vapi + Qdrant keys

# 3. Run
npm run dev
```

### Get API Keys

**Vapi** → [dashboard.vapi.ai](https://dashboard.vapi.ai) → API Keys → Public Key

**Qdrant** → [cloud.qdrant.io](https://cloud.qdrant.io) → Free cluster → URL + API Key

---

## 📂 Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation + language switcher
│   ├── HomePage.jsx        # Landing page
│   ├── VoiceAgent.jsx      # Vapi voice interaction
│   ├── KnowledgeBase.jsx   # Qdrant knowledge browser
│   ├── SOSPage.jsx         # Emergency SOS
│   └── AboutPage.jsx       # Architecture + info
├── config/vapi.js          # Vapi assistant config
├── services/
│   ├── vapiService.js      # Vapi call management
│   └── qdrantService.js    # Qdrant + knowledge base
└── index.css               # Global design system
```

---

## 🎯 Judging Criteria

| Criteria | VoiceAble |
|---------|-----------|
| Innovation | Voice-first for 300M+ underserved Indians |
| Technical Execution | Full Vapi + Qdrant integration |
| Real-world Impact | Govt schemes, healthcare, emergency services |
| Scalability | Qdrant scales to millions of vectors |
| Demo Quality | Live voice demo with instant Qdrant search |

---

**HackBLR 2026 · PS-3 · ✅ Vapi · ✅ Qdrant · Prize Pool: ₹35,000+**
