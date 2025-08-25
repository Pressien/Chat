import React, { useState } from "react";
import { InputGroup, FormControl, Button } from "react-bootstrap";

function MessageInput({ sendMessage, darkMode }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text);
    setText("");
  };

  return (
    <InputGroup className="p-2">
      <FormControl
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        className={darkMode ? "bg-dark text-light border-0" : ""}
      />
      <Button onClick={handleSend} variant={darkMode ? "light" : "primary"}>
        Send
      </Button>
    </InputGroup>
  );
}

export default MessageInput;
