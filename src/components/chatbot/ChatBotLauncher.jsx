import React, { useState } from "react";

const ChatBotLauncher = ({ isOpen, onToggle, orbSrc = "/ai-orb.gif" }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      className={`scb-launcher ${isOpen ? "scb-launcher--open" : ""}`}
      onClick={onToggle}
      aria-label={
        isOpen ? "Close SourceControl Assistant" : "Open SourceControl Assistant"
      }
      aria-expanded={isOpen}
    >
      <span className="scb-launcher__glow" aria-hidden="true" />
      <span className="scb-launcher__orb-ring">
        {!imgError ? (
          <img
            src={orbSrc}
            alt="SourceControl AI"
            className="scb-launcher__orb"
            draggable="false"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="scb-launcher__fallback" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </span>
        )}
      </span>

      <span className="scb-launcher__badge" aria-hidden="true">
        {isOpen ? (
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            <circle cx="9" cy="12" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="15" cy="12" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        )}
      </span>
    </button>
  );
};

export default ChatBotLauncher;
