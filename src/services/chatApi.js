/**
 * SourceControl AI — Chat & Lead Capture API Client
 * -------------------------------------------------
 * Only invoked when:
 *   1. User types a custom question in the <input> box -> sendChatMessage()
 *   2. User submits Name / Email / Phone after the first API reply -> submitLeadDetails()
 *
 * When your backend is ready, add to your Vite .env file:
 *   VITE_CHAT_API_URL=https://your-backend-url.vercel.app
 */

const API_BASE_URL = (import.meta.env.VITE_CHAT_API_URL || "").replace(
  /\/+$/,
  ""
);

/**
 * Calls your backend API for custom user questions typed into the input field.
 * Expected endpoint: POST ${API_BASE_URL}/api/chat
 * Expected JSON response: { success: true, reply: "..." } (or { reply: "..." })
 */
export async function sendChatMessage({ message, history = [] }) {
  if (!API_BASE_URL) {
    // Graceful placeholder response until VITE_CHAT_API_URL is configured
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      success: true,
      isPlaceholder: true,
      reply:
        "Thanks for your question! Our live AI assistant backend isn't connected yet—once VITE_CHAT_API_URL is configured, I'll answer custom questions directly from SourceControl's live API. Meanwhile, feel free to explore the quick topics below or leave your details so our team can respond."
    };
  }

  const res = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      history,
      source: "sourcecontrol-web"
    })
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }

  return {
    success: true,
    reply:
      data.reply ||
      data.message ||
      "Thank you for reaching out. Our team can walk you through that in detail."
  };
}

/**
 * Submits visitor lead details (Name, Email, Phone) collected after the first custom API reply.
 * Expected endpoint: POST ${API_BASE_URL}/api/leads
 */
export async function submitLeadDetails({ name, email, phone, firstQuestion }) {
  const payload = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    firstQuestion: firstQuestion || "",
    source: "sourcecontrol-chatbot",
    submittedAt: new Date().toISOString()
  };

  if (!API_BASE_URL) {
    // Store locally while testing without backend so the UI flow works end-to-end
    try {
      sessionStorage.setItem("sc_chatbot_lead", JSON.stringify(payload));
    } catch {
      // Ignore storage restrictions
    }
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true, storedLocally: true };
  }

  const res = await fetch(`${API_BASE_URL}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Lead submission failed (${res.status})`);
  }

  return { success: true, data };
}
