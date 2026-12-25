# Forge AI — starter project

Forge AI is a responsive game-development assistant interface. It can send game-design, scripting, level-design, and debugging requests to your existing AI backend.

## Important: backend connection
Your earlier Render service URL was `https://custom-ai-backend.onrender.com`. This starter assumes its chat route is `POST /chat` and accepts:
```json
{"messages":[{"role":"user","content":"Help me make a game"}]}
```
The exact route and response format were not confirmed. Check `src/server.js` in your Render/GitHub backend. If the route differs, edit `API_ENDPOINT` in `config.js`. If the response JSON uses another field, update the `reply` extraction in `app.js`.

The backend must allow browser requests from the website's origin (CORS). Do not put API keys in `config.js` or frontend files. Keep provider keys on the server.

## Run locally
1. Download and unzip the project.
2. Open the `forge-ai` folder.
3. Start a simple local web server in that folder, for example `python -m http.server 8000`.
4. Visit `http://localhost:8000`.
5. Check `config.js`, then send a test message.

You can also open `index.html` directly, but a local web server is more reliable.

## Deploy
1. Create a new GitHub repository named `forge-ai`.
2. Upload `index.html`, `styles.css`, `config.js`, and `app.js`.
3. In Render, create a **Static Site** connected to that repository.
4. Set the publish directory to the repository root. No build command is needed.
5. Deploy, open the static-site URL, and test the chat.

## Current features
- Responsive Forge AI dashboard
- Chat interface and quick prompts
- Game idea starters
- Tool prompts for scripts, bug fixing, feature planning, and testing
- Connects to a configurable chat API

## What it does not do yet
This is the first working interface, not an autonomous game engine. It asks your AI backend for plans and code. It does not directly publish a finished game, run Unity/Unreal/Roblox Studio, or safely execute generated code. Those require separate integrations and a controlled build/test workflow.

## Next build stages
1. Confirm the backend route, request format, response format, and CORS.
2. Add project saving and downloadable design documents.
3. Add engine-specific code templates (Roblox Lua, Unity C#, Unreal C++, browser JavaScript).
4. Add a code workspace with file editing and export.
5. Add safe preview/testing in a sandbox; never execute untrusted generated code on your server.
