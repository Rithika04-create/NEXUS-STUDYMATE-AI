# API
The project ships **no API endpoints**. It can call one you host, set in Settings.

**Request:** `POST <your URL>`, JSON body with `question`, `action`, `mode`, `docPriority`, `model`, `passages` [{doc,page,text}], `history` (last 8 {role,text}), `instructions`.

**Response:** JSON `{"text":"..."}` (also accepts `answer` or Gemini `candidates`), or a streamed `data:` / plain-text body. Timeout: 45 seconds. A non-2xx status shows an error.

**Backend duties:** keep `GEMINI_API_KEY` server-side, allow CORS if on another origin, and limit requests. Model names listed in the app may be retired; check Google's current model list and set the model on the server.
