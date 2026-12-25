const $ = (id) => document.getElementById(id);
const messages = [];
function addBubble(role, text) {
  const el = document.createElement("div");
  el.className = `bubble ${role}`;
  const label = document.createElement("b");
  label.textContent = role === "user" ? "You" : "Forge AI";
  const body = document.createElement("p");
  body.textContent = text;
  el.append(label, body); $("messages").append(el);
  $("messages").scrollTop = $("messages").scrollHeight;
}
async function sendMessage(text) {
  const content = text.trim(); if (!content) return;
  addBubble("user", content); messages.push({role:"user",content});
  $("prompt").value = ""; $("send").disabled = true; $("send").textContent = "Thinking…";
  try {
    const endpoint = window.FORGE_CONFIG?.API_ENDPOINT;
    if (!endpoint || endpoint.includes("YOUR_")) throw new Error("Set API_ENDPOINT in config.js first.");
    const response = await fetch(endpoint, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({messages})
    });
    const raw = await response.text();
    if (!response.ok) throw new Error(`Backend returned ${response.status}: ${raw.slice(0,400)}`);
    let data; try { data = JSON.parse(raw); } catch { data = {reply:raw}; }
    const reply = data.reply || data.response || data.text || data.message ||
      data.choices?.[0]?.message?.content || data.candidates?.[0]?.content?.parts?.map(p=>p.text).join("\n");
    if (!reply) throw new Error("The backend responded, but Forge AI couldn't find the reply text. Check the response format in app.js.");
    messages.push({role:"assistant",content:reply}); addBubble("assistant",reply);
  } catch (err) {
    addBubble("assistant",`I couldn't reach the AI backend. ${err.message}\n\nCheck the endpoint in config.js, confirm the backend is live, and make sure it allows requests from this website (CORS).`);
  } finally { $("send").disabled=false; $("send").textContent="Send ↑"; }
}
$("send").addEventListener("click",()=>sendMessage($("prompt").value));
$("prompt").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage($("prompt").value)}});
$("clearChat").addEventListener("click",()=>{messages.length=0;$("messages").replaceChildren();addBubble("assistant","Fresh start. What are we building?")});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n.dataset.tab==="assistant"));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="assistant"));$("pageTitle").textContent="What are we building today?";sendMessage(b.dataset.prompt)}));
document.querySelectorAll(".nav").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n===b));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===b.dataset.tab));$("pageTitle").textContent=({assistant:"What are we building today?",projects:"Game project ideas",tools:"Developer toolkit"})[b.dataset.tab]}));
$("newProject").addEventListener("click",()=>{document.querySelector('[data-tab="assistant"]').click();$("prompt").focus()});
