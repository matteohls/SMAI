# 🤖 Smartschool AI – Chrome Extensie

Smartschool AI is een Chrome-extensie die een AI Assistent toevoegt aan Smartschool.
Via een knop in de topnavigatie kan je snel vragen stellen aan Mistral AI, met een moderne en volledig instelbare interface.

## ✨ Features

- AI-knop in de Smartschool topnavigatie
- Popup chat met Mistral AI
- Light / Dark mode (automatisch + handmatig)
- Instellingenmenu
  - Knopkleuren
  - Tekstgrootte
  - Hoekafronding
  - Knop-transparantie
- Instellingen worden lokaal opgeslagen
- Modern en clean design

## 📁 Bestandsstructuur

.
├── manifest.json
├── content.js
├── service_worker.js
├── styles.css
└── README.md

## 🚀 Installatie (Developer Mode)

1. Download of clone deze repository
2. Ga naar chrome://extensions
3. Zet Developer mode aan
4. Klik op Load unpacked
5. Selecteer de projectmap
6. Open Smartschool
7. De AI Assistent knop verschijnt automatisch in de topbalk

## 🔑 Mistral API Key

De API key staat hard-coded in service_worker.js.
Dit is niet veilig voor publieke repositories of productiegebruik.

const MISTRAL_API_KEY = "JOUW_API_KEY_HIER";

Aanbevolen verbeteringen:
- API key opslaan via chrome.storage
- API calls via een eigen backend
- Build-time injectie van secrets

## 🧠 AI Configuratie

- Provider: Mistral AI
- Endpoint: /v1/chat/completions
- Model: mistral-small

## 🎨 Thema & Styling

- CSS variabelen voor light/dark mode
- Automatische detectie van systeemthema
- Thema wordt opgeslagen via localStorage
- UI-instellingen realtime aanpasbaar

## 🔐 Permissions

"permissions": ["storage", "activeTab", "scripting"]
"host_permissions":
- https://*.smartschool.be/*
- https://api.mistral.ai/*

## 🚧 Mogelijke uitbreidingen

- Chatgeschiedenis
- Antwoorden kopiëren
- Context per pagina of vak
- Veilige API-afhandeling
- Meertalige ondersteuning

## ⚠️ Disclaimer

Deze extensie is niet officieel verbonden aan Smartschool.
Gebruik is volledig op eigen verantwoordelijkheid.

## ❤️ Credits

Gemaakt met focus op UX, snelheid en AI-integratie.
Feel free om te forken, verbeteren of feedback te geven.
