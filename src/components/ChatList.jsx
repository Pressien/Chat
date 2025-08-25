import React from "react";

export default function ChatList({ chats, activeId, onSelect }) {
  return (
    <div className="list">
      {chats.map((c) => {
        const last = c.messages[c.messages.length - 1];
        return (
          <div
            key={c.id}
            className={`item ${activeId === c.id ? "active" : ""}`}
            onClick={() => onSelect(c.id)}
          >
            <img src={c.avatar} alt={c.name} />
            <div>
              <div className="name">{c.name}</div>
              <div className="preview">{last?.text || ""}</div>
            </div>
            <span className={`dot ${c.online ? "" : "off"}`} />
          </div>
        );
      })}
    </div>
  );
}
