# Real-Time ISS & News Dashboard

A complete full-stack React + Vite web application that tracks the International Space Station (ISS) in real-time, displays the latest science and space news, and features an AI chatbot that answers questions strictly based on the dashboard data.

## Features

- **Live ISS Tracking**: Real-time position tracking on an interactive Leaflet map.
- **Speed Calculation**: Uses the Haversine formula to calculate and graph the ISS speed over the last 30 intervals.
- **Astronauts List**: Displays astronauts currently in space.
- **News Dashboard**: Fetches latest science news using NewsAPI (with a robust fallback), includes search and sorting capabilities, and caches data locally.
- **AI Chatbot**: Floating chatbot powered by Hugging Face (Mistral-7B) that uses contextual prompting to answer questions *only* using the data currently visible on the dashboard.
- **Data Visualization**: Recharts for speed tracking and news distribution.
- **UI/UX**: Dark mode / Light mode, responsive design, beautiful Tailwind CSS styling.

## Tech Stack

- **Frontend**: React + Vite, Tailwind CSS v4
- **Libraries**: Axios, React Leaflet, Leaflet, Recharts, React Icons, React Hot Toast
- **AI Integration**: Hugging Face Inference API (Mistral-7B-Instruct-v0.2)
- **Deployment**: Configured for Vercel

## Installation Steps

1. Clone the repository or navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Setup

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your API keys:
   - `VITE_NEWS_API_KEY`: Your key from NewsAPI (optional, uses fallback if missing).
   - `VITE_AI_TOKEN`: Your Hugging Face token.

## Running Locally

Start the Vite development server:
```bash
npm run dev
```

## Deployment Steps (Vercel)

1. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. Deploy the application:
   ```bash
   vercel --prod
   ```
3. Make sure to add your environment variables (`VITE_NEWS_API_KEY`, `VITE_AI_TOKEN`) in the Vercel project settings.

## AI / LLM Explanation
The floating chatbot uses the **Hugging Face Inference API**. When a user sends a message, the application dynamically builds a prompt that injects the current state of the dashboard (ISS location, speed, astronauts, and latest news headlines). The prompt instructs the LLM (Mistral-7B-Instruct-v0.2) to *only* answer using this provided data.
