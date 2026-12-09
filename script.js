const WHATSAPP_LINK = ""; // Add your own official WhatsApp click-to-chat link here when ready.

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("projectForm");
form?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "AI Vision Studio project enquiry",
    "Name: " + data.get("name"),
    "Service: " + data.get("service"),
    "Details: " + (data.get("details") || "Not provided")
  ].join("\n");
  const status = document.getElementById("formMessage");
  if (WHATSAPP_LINK.trim()) {
    const url = new URL(WHATSAPP_LINK);
    url.searchParams.set("text", message);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
    status.textContent = "Your enquiry has been prepared in WhatsApp. Please review it before sending.";
  } else {
    status.textContent = "Your enquiry is ready. The studio owner still needs to add the official WhatsApp link before messages can be sent.";
    status.style.color = "#e8c9a5";
  }
});

const panel = document.getElementById("chatPanel");
const launch = document.getElementById("chatLaunch");
const messages = document.getElementById("chatMessages");
const options = document.getElementById("chatOptions");
const input = document.getElementById("chatInput");
let chatStep = 0;
const enquiry = {};
function bubble(text, who) {
  const item = document.createElement("div");
  item.className = "chat-bubble " + who;
  item.textContent = text;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}
function askNext() {
  if (chatStep === 1) bubble("Great. What is your name?", "bot");
  else if (chatStep === 2) bubble("Briefly describe what you want to create.", "bot");
  else if (chatStep === 3) bubble("When would you like the project completed?", "bot");
  else if (chatStep === 4) {
    bubble("Thanks, " + enquiry.name + ". Your enquiry summary is ready. Use the contact form below to prepare it for the studio. This assistant is a guided form, not a live AI agent.", "bot");
    options.innerHTML = '<button data-answer="Start another enquiry">Start another enquiry</button>';
  }
}
function answer(value) {
  if (!value.trim()) return;
  bubble(value, "user");
  if (value === "Start another enquiry") {
    chatStep = 0; Object.keys(enquiry).forEach(k => delete enquiry[k]);
    options.innerHTML = '<button data-answer="AI Video Creation">AI Video</button><button data-answer="AI Image Creation">AI Image</button><button data-answer="Website Design">Website</button><button data-answer="Graphic Design">Graphic design</button><button data-answer="Something else">Something else</button>';
    bubble("What service are you interested in?", "bot"); return;
  }
  if (chatStep === 0) { enquiry.service = value; chatStep = 1; options.innerHTML = ""; askNext(); }
  else if (chatStep === 1) { enquiry.name = value; chatStep = 2; askNext(); }
  else if (chatStep === 2) { enquiry.details = value; chatStep = 3; askNext(); }
  else if (chatStep === 3) { enquiry.deadline = value; chatStep = 4; askNext(); }
}
options?.addEventListener("click", event => {
  const button = event.target.closest("button[data-answer]");
  if (button) answer(button.dataset.answer);
});
document.getElementById("chatSend")?.addEventListener("click", () => {
  const value = input.value.trim(); if (!value) return;
  input.value = ""; answer(value);
});
input?.addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("chatSend").click();
});
launch?.addEventListener("click", () => { panel.hidden = false; launch.hidden = true; });
document.getElementById("chatClose")?.addEventListener("click", () => { panel.hidden = true; launch.hidden = false; });