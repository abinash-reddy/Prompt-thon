# 🍛 CraveTelangana — AI-Powered Food Decision Assistant

> *"Annam Brahma"* – Food is God. Let every meal be a smart decision.

![CraveTelangana Hero](https://images.unsplash.com/photo-1589187771213-3dec07b676a6?auto=format&fit=crop&w=1200&q=80)

---

## 🚨 Problem Statement

People in Telangana — especially students and working professionals — face:
- **Unhealthy eating habits**: frequent biryani, fried snacks, fast food
- **Irregular meal timing**: late-night eating, skipping breakfast
- **Lack of awareness** of nutritious local alternatives

---

## 💡 Solution

**CraveTelangana** is a smart, AI-powered food assistant that:
- Suggests *what to eat right now* based on your craving, time of day, and dietary preference
- Proposes a **healthier Telangana alternative** for every dish
- Shows **nearby healthy restaurants** on Google Maps
- Tracks your food history on a personal dashboard

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🧠 **AI Recommendations** | Groq Llama-3.3–powered dish suggestions with healthy swaps |
| 🔐 **Google Auth** | Firebase Authentication with one-click Google Sign-In |
| 🗺️ **Google Maps** | Discover nearby healthy tiffin centres & millet hubs in Hyderabad |
| 📊 **Dashboard** | Personal meal log with stats, history, and craving insights |
| 📱 **Responsive UI** | Fully responsive — works on mobile, tablet, and desktop |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| AI Engine | Groq (Llama-3.3-70b-versatile) |
| Auth | Firebase Authentication (Google OAuth) |
| Database | Firebase Firestore |
| Maps | Google Maps JavaScript API (`@react-google-maps/api`) |
| Fonts | Inter + Outfit (Google Fonts) |

---

## 🚀 How to Run

### Prerequisites
- Node.js 18+
- A Firebase project with Google Auth enabled
- A Groq API key from [Groq Cloud](https://console.groq.com/keys)
- A Google Maps API key (optional — maps will show loading state without it)


### 1. Clone the Repository
```bash
git clone https://github.com/your-username/cravetelangana.git
cd cravetelangana
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_GOOGLE_MAPS_API_KEY=your_maps_api_key_here

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for Production
```bash
npm run build
```
The output is in the `dist/` folder — ready to deploy or load as a Chrome Extension.

---

## 📂 Project Structure

```
src/
├── components/
│   └── Navbar.jsx          # Sticky navigation with auth state
├── pages/
│   ├── Landing.jsx         # Hero + feature showcase
│   ├── Onboarding.jsx      # Profile setup & Google login
│   ├── Recommendations.jsx # AI food recommendation engine
│   └── Dashboard.jsx       # Personal analytics & meal history
├── services/
│   ├── aiService.js        # Gemini AI integration
│   ├── authService.js      # Firebase Google Auth
│   └── mapService.jsx      # Google Maps component
├── firebase.js             # Firebase configuration
├── App.jsx                 # Router + auth state management
├── main.jsx                # React entry point
└── index.css               # Global design tokens & utilities
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Primary | `#10b981` (Emerald 500) | CTAs, active states, success indicators |
| Accent | `#f97316` (Orange 500) | Telangana spice, Non-Veg category |
| Tech | `#6366f1` (Indigo 500) | AI badges, map, analytics |
| Background | `#f8fafc` (Slate 50) | App background |
| Font (Headings) | Outfit 700–900 | Bold, modern headings |
| Font (Body) | Inter 400–700 | Clean, readable UI text |

---

## 📋 Hackathon Compliance

- ✅ Repository size < 10MB (no large assets bundled)
- ✅ No heavy ML models — uses prompt-based Gemini API
- ✅ Single `main` branch
- ✅ Clean, modular, maintainable code
- ✅ Minimal dependencies
- ✅ Responsive design

---

## 🏆 Made for Promptathon 2026

Built with ❤️ for the people of Telangana.
