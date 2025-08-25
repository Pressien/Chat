import React, { useEffect, useRef, useState } from "react";

export default function ChatWindow({ chat, user }) {
  const [messages, setMessages] = useState(chat.messages);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  // when switching chats, load their messages
  useEffect(() => {
    setMessages(chat.messages);
    setTyping(false);
    setText("");
  }, [chat]);

  // auto-scroll to the latest
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    const msg = text.trim();
    if (!msg) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { from: "Me", text: msg, time: now }]);
    setText("");
    // simulate other person typing + reply
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = { from: chat.name, text: "Okay, got it.", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
      setMessages((prev) => [...prev, reply]);
    }, 1200);
  };

  return (
    <>
      <div className="header">
        <img src={chat.avatar} alt={chat.name} />
        <div className="title">{chat.name}</div>
      </div>

      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.from === "Me" ? "me" : "them"}`}>
            <div>{m.text}</div>
            <span className="time">{m.time}</span>
          </div>
        ))}
        {typing && <div className="typing">{chat.name} is typing…</div>}
        <div ref={endRef} />
      </div>

      <div className="input">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Type a message"
        />
        <button onClick={send}>Send</button>
      </div>
    </>
  );
}
