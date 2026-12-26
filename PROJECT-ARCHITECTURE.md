# Architecture
- **Frontend:** `index.html` (views), `src/styles/main.css` (themes, layout), `src/js/app.js` (logic).
- **Storage:** app state is saved in the browser's localStorage. There is no server database.
- **Documents:** PDF/TXT text is extracted in the browser (PDF.js for PDF).
- **AI, offline:** Guide Mode finds relevant passages with JavaScript and builds answers from them. It is rule-based, not a language model.
- **AI, online (optional):** the question, mode, passages and recent history are sent to a backend URL set in Settings. That backend is not part of this repository.

    User -> UI -> passage retrieval -> Guide Mode answer
                                    \-> optional backend -> Gemini
