import { useState } from "react";
import "./Chatbot.css";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 How can we assist you today?", bot: true }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const updated = [...messages, { text: input, bot: false }];
    setMessages(updated);

    let reply = "Please explore our Services page.";

    if (input.toLowerCase().includes("book")) {
      reply = "You can book a meeting via the Book Appointment page.";
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { text: reply, bot: true }]);
    }, 600);

    setInput("");
  };

  return (
    <>
      <div className="chat-toggle" onClick={() => setOpen(!open)}>💬</div>

      {open && (
        <div className="chat-window">
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={msg.bot ? "bot" : "user"}>
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
