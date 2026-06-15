# LegendsTalks AI - Chat With History's Greatest Minds 🧠⚡

LegendsTalks is an interactive chatbot application where users can converse with historical figures (such as Albert Einstein, APJ Abdul Kalam, Nikola Tesla, and Dr. B. R. Ambedkar). It features a beautiful, glassmorphic React frontend and a robust Flask backend powered by the Groq API.

## Project Structure

```
LegendsTalks/
├── backend/            # Flask Web API & AI logic
│   ├── datasets/       # Wikipedia info, quotes, and Goodreads CSVs
│   ├── personas/       # JSON configuration files for character personalities
│   ├── app.py          # Main Flask entrypoint
│   └── requirements.txt
├── frontend/           # React + Vite client app
│   ├── src/            # Components, assets, styles
│   └── package.json
├── render.yaml         # Render Blueprint for easy deployment
└── README.md           # Documentation
```

---

## Local Development Setup

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **Python** (v3.10 or higher)
- **Groq API Key** (Get one from the [Groq Console](https://console.groq.com/))

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On macOS/Linux:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `backend` folder and add your Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```
5. Start the backend server:
   ```bash
   # On Windows:
   $env:PYTHONIOENCODING="utf-8"
   python app.py
   ```
   The backend will start at `http://127.0.0.1:5000`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the node packages:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser to view the application.

---

## Deploying to Render

This project contains a `render.yaml` Blueprint file, which allows you to deploy both the frontend and backend to Render at the same time.

### Step-by-Step Deployment Guide:

1. **Push your code to GitHub/GitLab**:
   Make sure all your local changes (including `render.yaml`) are pushed to a repository on GitHub, GitLab, or Bitbucket.

2. **Connect to Render**:
   - Go to your [Render Dashboard](https://dashboard.render.com/).
   - Click on the **New +** button in the top right corner.
   - Select **Blueprint** from the drop-down menu.

3. **Select your Repository**:
   - Search for and select your repository containing this project.
   - Name your Blueprint group (e.g., `legendstalks-group`).

4. **Configure Environment Variables**:
   - Render will parse `render.yaml` and prompt you to input the `GROQ_API_KEY` for the backend service.
   - Paste your **Groq API Key** in the value field.

5. **Deploy**:
   - Click **Apply** or **Deploy**.
   - Render will automatically:
     - Provision the Python backend service, run `pip install`, and start `gunicorn app:app`.
     - Provision the Static Site frontend, set `VITE_API_URL` to point to the backend service, compile the React bundle using `npm run build`, and serve the static files.

Once the build finishes, you will receive two URLs (one for the backend service and one for the frontend static site). You can open the frontend static site URL in your browser to interact with the deployed application!
