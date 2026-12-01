import React, { useState, useRef, useEffect, useCallback } from "react";
import "../../styles/chatbot.css";
import ChatBotLauncher from "./ChatBotLauncher";
import LeadCaptureCard from "./LeadCaptureCard";
import {
  CHATBOT_BRAND,
  INITIAL_SUGGESTION_IDS,
  SUGGESTED_QA_MAP,
  getSuggestionsByIds,
  formatTime
} from "../../data/sourceControlChatData";
import { sendChatMessage, submitLeadDetails } from "../../services/chatApi";

const LEAD_SESSION_KEY = "sc_chatbot_lead_prompted";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);

  const [messages, setMessages] = useState(() => [
    {
      id: "sc-welcome",
      sender: "bot",
      text: CHATBOT_BRAND.welcomeMessage,
      time: formatTime(),
      source: "local"
    }
  ]);

  const [activeSuggestionIds, setActiveSuggestionIds] = useState(
    INITIAL_SUGGESTION_IDS
  );
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Lead capture states — triggered ONLY after the first custom <input> question + API reply
  const [hasTriggeredLead, setHasTriggeredLead] = useState(() => {
    try {
      return sessionStorage.getItem(LEAD_SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [firstApiQuestion, setFirstApiQuestion] = useState("");
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [leadDismissed, setLeadDismissed] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const timersRef = useRef([]);

  const scheduleTimer = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Smooth mount/unmount lifecycle so slide animation always completes cleanly
  const openChat = useCallback(() => {
    setIsRendered(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsOpen(true));
    });
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    scheduleTimer(() => setIsRendered(false), 320);
  }, [scheduleTimer]);

  const toggleChat = useCallback(() => {
    if (isOpen) closeChat();
    else openChat();
  }, [isOpen, openChat, closeChat]);

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeChat]);

  // Lock page scroll on mobile while chat sheet is open
  useEffect(() => {
    if (!isOpen) return;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!isMobile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Auto-scroll smoothly to bottom
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, submittedLead, leadDismissed, isOpen]);

  /**
   * 1. SUGGESTED QUESTION CLICK — Purely local from `src/data/sourceControlChatData.js`
   *    NO API call is made here.
   */
  const handleSuggestionClick = (qaItem) => {
    if (isTyping || !qaItem) return;

    const userMsg = {
      id: `user-sugg-${Date.now()}`,
      sender: "user",
      text: qaItem.question,
      time: formatTime()
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    scheduleTimer(() => {
      const botMsg = {
        id: `bot-sugg-${Date.now()}`,
        sender: "bot",
        text: qaItem.answer,
        time: formatTime(),
        source: "local"
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      if (qaItem.followUps?.length) {
        setActiveSuggestionIds(qaItem.followUps);
      }
    }, 360);
  };

  /**
   * 2. CUSTOM INPUT SUBMIT — Calls backend API (`sendChatMessage`)
   *    After the FIRST input question receives its API reply, prompts for Name, Email & Phone.
   */
  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const historyPayload = messages
      .filter((m) => m.type !== "lead-form")
      .slice(-10)
      .map((m) => ({ sender: m.sender, text: m.text }));

    const userMsg = {
      id: `user-api-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: formatTime()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const shouldAskLeadAfterReply = !hasTriggeredLead;

    try {
      const data = await sendChatMessage({
        message: trimmed,
        history: historyPayload
      });

      const apiReplyMsg = {
        id: `bot-api-${Date.now()}`,
        sender: "bot",
        text: data.reply,
        time: formatTime(),
        source: "api"
      };

      setMessages((prev) => [...prev, apiReplyMsg]);
      setIsTyping(false);

      // Trigger Name / Email / Phone capture right after the FIRST custom input API reply
      if (shouldAskLeadAfterReply) {
        setHasTriggeredLead(true);
        setFirstApiQuestion(trimmed);
        try {
          sessionStorage.setItem(LEAD_SESSION_KEY, "true");
        } catch {
          // Ignore storage restrictions
        }

        scheduleTimer(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: `bot-lead-prompt-${Date.now()}`,
              sender: "bot",
              type: "lead-form",
              text: CHATBOT_BRAND.leadPromptMessage,
              time: formatTime()
            }
          ]);
        }, 650);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: "bot",
          text: "I couldn't connect to the SourceControl API right now. Please try again shortly, or explore the quick topics below.",
          time: formatTime(),
          source: "error"
        }
      ]);
      setIsTyping(false);
    }
  };

  /**
   * 3. LEAD CAPTURE HANDLERS (Name, Email, Phone)
   */
  const handleLeadSubmit = async ({ name, email, phone }) => {
    setIsSubmittingLead(true);
    try {
      await submitLeadDetails({
        name,
        email,
        phone,
        firstQuestion: firstApiQuestion
      });
      setSubmittedLead({ name, email, phone });
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-lead-thanks-${Date.now()}`,
          sender: "bot",
          text: `Thanks, ${name}! We've noted your details (${email}). Feel free to ask any other questions about SourceControl Canvas, AI Gateway, or governance policies.`,
          time: formatTime()
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-lead-fail-${Date.now()}`,
          sender: "bot",
          text: "We couldn't save your contact details right now—you can also reach us anytime via the Contact page.",
          time: formatTime()
        }
      ]);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const handleLeadSkip = () => {
    setLeadDismissed(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-lead-skip-${Date.now()}`,
        sender: "bot",
        text: "No problem at all! Continue exploring SourceControl whenever you're ready.",
        time: formatTime()
      }
    ]);
  };

  const handleResetTopics = () => {
    setActiveSuggestionIds(Object.keys(SUGGESTED_QA_MAP));
  };

  const currentSuggestions = getSuggestionsByIds(activeSuggestionIds);

  return (
    <div className="scb-root">
      {isRendered && (
        <div
          className={`scb-overlay ${isOpen ? "scb-overlay--open" : ""}`}
          onClick={closeChat}
          aria-hidden={!isOpen}
        >
          <section
            className={`scb-sheet ${isOpen ? "scb-sheet--open" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="SourceControl AI Assistant"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle */}
            <div className="scb-grab-bar" onClick={closeChat}>
              <span />
            </div>

            {/* Enterprise Header */}
            <header className="scb-header">
              <div className="scb-header__left">
                <button
                  type="button"
                  className="scb-icon-btn"
                  onClick={closeChat}
                  aria-label="Close chat"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                <div className="scb-avatar">
                  <img
                    src={CHATBOT_BRAND.orbGifPath}
                    alt="SourceControl AI"
                    draggable="false"
                  />
                  <span className="scb-online-dot" />
                </div>

                <div className="scb-identity">
                  <div className="scb-name-row">
                    <h4 className="scb-name">{CHATBOT_BRAND.name}</h4>
                    <span className="scb-verified" title="Official AI Guide">
                      ✦
                    </span>
                  </div>
                  <p className={`scb-status ${isTyping ? "scb-status--typing" : ""}`}>
                    {isTyping
                      ? CHATBOT_BRAND.statusTyping
                      : CHATBOT_BRAND.statusOnline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="scb-topics-btn"
                onClick={handleResetTopics}
                title="Show all quick topics"
              >
                All Topics
              </button>
            </header>

            {/* Message Thread */}
            <div className="scb-thread">
              <div className="scb-date-pill">{CHATBOT_BRAND.tagline}</div>

              {messages.map((msg) => (
                <div key={msg.id} className="scb-msg-group">
                  <div className={`scb-row scb-row--${msg.sender}`}>
                    {msg.sender === "bot" && (
                      <img
                        src={CHATBOT_BRAND.orbGifPath}
                        alt=""
                        className="scb-mini-avatar"
                        draggable="false"
                      />
                    )}

                    <div className={`scb-bubble scb-bubble--${msg.sender}`}>
                      <p className="scb-bubble__text">{msg.text}</p>
                      <div className="scb-bubble__meta">
                        <span className="scb-time">{msg.time}</span>
                        {msg.sender === "user" && (
                          <span className="scb-ticks" aria-label="Sent">
                            ✓✓
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Inline Lead Capture Form Card (Appears after first custom input API reply) */}
                  {msg.type === "lead-form" && !leadDismissed && (
                    <div className="scb-lead-slot">
                      <LeadCaptureCard
                        onSubmit={handleLeadSubmit}
                        onSkip={handleLeadSkip}
                        isSubmitting={isSubmittingLead}
                        submittedData={submittedLead}
                      />
                    </div>
                  )}
                </div>
              ))}

              {/* Initial Inline Suggested Question Cards (before user sends first message) */}
              {messages.length === 1 && !isTyping && (
                <div className="scb-starter-grid">
                  {currentSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="scb-starter-card"
                      onClick={() => handleSuggestionClick(item)}
                    >
                      <span className="scb-starter-card__tag">
                        {item.category}
                      </span>
                      <span className="scb-starter-card__q">
                        {item.question}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Smooth Typing Indicator */}
              {isTyping && (
                <div className="scb-row scb-row--bot">
                  <img
                    src={CHATBOT_BRAND.orbGifPath}
                    alt=""
                    className="scb-mini-avatar"
                    draggable="false"
                  />
                  <div className="scb-bubble scb-bubble--bot scb-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Instant Local Suggestion Chips Bar (Zero API calls) */}
            {messages.length > 1 && currentSuggestions.length > 0 && (
              <div className="scb-quick-bar" aria-label="Suggested questions">
                {currentSuggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="scb-quick-chip"
                    disabled={isTyping}
                    onClick={() => handleSuggestionClick(item)}
                  >
                    {item.question}
                  </button>
                ))}
              </div>
            )}

            {/* Custom Question Input Bar (Calls API on submit) */}
            <form className="scb-composer" onSubmit={handleCustomSubmit}>
              <div className="scb-input-shell">
                <span className="scb-input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M12 2l1.8 5.4L19 9.2l-5.2 1.8L12 16.4l-1.8-5.4L5 9.2l5.2-1.8L12 2zm7 12l.9 2.6L22.5 17.5l-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14z" />
                  </svg>
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Ask anything about SourceControl..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isTyping}
                  maxLength={1000}
                />
                <button
                  type="submit"
                  className={`scb-send-btn ${
                    input.trim() && !isTyping ? "is-ready" : ""
                  }`}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19V5M5 12l7-7 7 7" />
                  </svg>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Floating Bottom-Left Animated Orb */}
      <ChatBotLauncher
        isOpen={isOpen}
        onToggle={toggleChat}
        orbSrc={CHATBOT_BRAND.orbGifPath}
      />
    </div>
  );
};

export default ChatBot;
