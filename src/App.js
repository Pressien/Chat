import React, { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";

const initialChats = [
  {
    id: 1,
    name: "Ananya",
    avatar: "https://i.pinimg.com/736x/25/06/c9/2506c909c706c6fcbaaf686aafc5032e.jpg",
    online: true,
    messages: [
      { from: "Ananya", text: "Hey, how are you?", time: "10:00 AM" },
      { from: "Me", text: "Good!", time: "10:02 AM" }
    ]
  },
  {
    id: 2,
    name: "Meera",
    avatar: "https://i.pinimg.com/736x/e0/14/04/e0140489d908e4e5ffb36cb8761b2d98.jpg",
    online: false,
    messages: [
      { from: "Meera", text: "Did you complete the work?", time: "9:15 AM" },
      { from: "Me", text: "Yes, on it.", time: "9:18 AM" }
    ]
  },
  {
    id: 3,
    name: "Riya",
    avatar: "https://i.pinimg.com/736x/7c/3e/1e/7c3e1e81c4d5e1ddf9343f98601b3a96.jpg",
    online: true,
    messages: [
      { from: "Riya", text: "Free to call in 10?", time: "Yesterday" }
    ]
  },
  {
    id: 4,
    name: "Priya",
    avatar: "https://i.pinimg.com/736x/b2/6b/dd/b26bddf779a0d4e1de13d92edabe2926.jpg",
    online: true,
    messages: [
      { from: "Priya", text: "Let's plan for Saturday.", time: "Monday" }
    ]
  }
];

export default function App() {
  const [user, setUser] = useState(null);              // username after login
  const [chats] = useState(initialChats);
  const [activeId, setActiveId] = useState(null);      // which chat is open

  if (!user) return <Login onLogin={setUser} />;

  const activeChat = chats.find(c => c.id === activeId) || null;

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">Chat</div>
        <div className="me">
          <div className="me__avatar">{user?.[0]?.toUpperCase() || "U"}</div>
          <div className="me__name">{user}</div>
        </div>
        <ChatList
          chats={chats}
          activeId={activeId}
          onSelect={setActiveId}
        />
      </aside>

      <main className="main">
        {activeChat ? (
          <ChatWindow chat={activeChat} user={user} />
        ) : (
          <div className="placeholder">Select a chat to start messaging</div>
        )}
      </main>
    </div>
  );
}
