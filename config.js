// Set this to the exact POST endpoint your Node.js backend exposes.
// Your earlier Render service URL was https://custom-ai-backend.onrender.com.
// Confirm the route in src/server.js before changing this value.
window.FORGE_CONFIG = {
  API_ENDPOINT: "https://custom-ai-backend.onrender.com/chat",
  // Expected request shape: { messages: [{ role: "user", content: "..." }] }
  // If your backend uses another route or response format, update app.js.
  REQUEST_MODE: "messages"
};