# NEXUS STUDYMATE AI
A browser-based study assistant: chat with your documents, notes, flashcards, quizzes, exam simulator, mind maps, voice tutor, planner, focus timer and progress analytics.

## Tech
HTML, CSS, vanilla JavaScript, PDF.js (CDN), Google Fonts, browser localStorage.

## Run
Needs Python 3 (to serve) and Node.js 18+ (to test and build). There are no packages to download.

    git clone https://github.com/Rithika04-create/NEXUS-STUDYMATE-AI.git
    cd NEXUS-STUDYMATE-AI
    npm install
    npm start        # open http://localhost:5173
    npm test
    npm run build    # output in dist/

On Windows, if `python3` is not found, run `python -m http.server 5173`.

## Environment variables
None for the website. See API-DOCUMENTATION.md to connect an AI backend.

## Limitations
No backend or database is included. Without a backend the app runs in document-only Guide Mode. PDF upload needs internet (PDF.js comes from a CDN).

## Tools used
Initial version generated with Sider.ai.
