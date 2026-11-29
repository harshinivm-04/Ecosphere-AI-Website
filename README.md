# 🌿 EcoSphere

A smart, AI-powered dashboard for tracking household electricity, water, and carbon usage — with predictive insights, a Gemini-powered chatbot assistant, and real-time usage logging.

🔗 **Live demo:** https://ecosphere-ai-website.vercel.app

## Features

- 📊 **Dashboard** — At-a-glance summary cards for electricity, water, and carbon footprint
- 🎯 **Eco Score** — A single 0–100 score summarizing overall household eco-performance, visualized as a radial gauge
- 🤖 **AI Chatbot Assistant** — Powered by the Gemini API, answers questions about your usage, savings tips, and predictions, with quick-reply buttons and conversation memory for follow-up questions
- ✏️ **Real-time reading logger** — Log daily electricity/water readings, stored locally in the browser
- 📈 **Usage prediction** — Estimates your monthly bill based on average daily usage trends
- 📄 **Report export** — Download usage reports as PDF or CSV
- 🌗 **Dark/light theme toggle**
- 📱 **Responsive design** — Works across desktop, tablet, and mobile

## Tech Stack

- HTML, CSS, JavaScript (vanilla)
- [ApexCharts](https://apexcharts.com/) for data visualization
- [Google Gemini API](https://ai.google.dev/) for the chatbot
- [jsPDF](https://github.com/parallax/jsPDF) for PDF report export
- Browser `localStorage` for client-side data persistence

## Pages

| Page | Description |
|---|---|
| `index.html` | Login / landing page |
| `dashboard.html` | Main dashboard with summary cards, Eco Score, and reading logger |
| `electricity.html` | Electricity usage details |
| `water.html` | Water usage details |
| `carbon.html` | Carbon footprint tracking |
| `reports.html` | Usage reports with PDF/CSV export |
| `chatbot.html` | AI chatbot assistant |
| `settings.html` | User settings |
| `notifications.html` | Alerts and notifications |

## Getting Started

1. Clone the repo
```bash
   git clone https://github.com/harshinivm-04/Ecosphere-AI-Website.git
```
2. Open `index.html` in your browser — no build step required, it's plain HTML/CSS/JS.
3. To enable the chatbot, add your own [Gemini API key](https://aistudio.google.com/apikey) in `chatbot.html`.

## Screenshots
<img width="1522" height="697" alt="Screenshot 2026-07-11 180221" src="https://github.com/user-attachments/assets/8969f86b-0fe2-493b-afa9-f599782eadf6" />
<img width="1525" height="692" alt="Screenshot 2026-07-11 180453" src="https://github.com/user-attachments/assets/0632b1d9-cbe9-4d92-85f0-bb57d0e88536" />
<img width="1536" height="700" alt="Screenshot 2026-07-11 180619" src="https://github.com/user-attachments/assets/30f6e2f4-3b96-4ce5-b10c-35a8c627b3b2" />



## Future Improvements

- Backend integration for persistent, multi-device data storage
- Real meter-reading image capture and OCR
- Gamification badges for consistent usage reduction

## Author

Built by [Harshini](https://github.com/harshinivm-04) — project concept, chatbot integration, predictive usage logging, report export, and UI enhancements.
