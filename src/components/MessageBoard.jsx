import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState([]);
  const [addMessage, setAddMessage] = useState("");

  const handleMessage = () => {
    if (!addMessage.trim()) return;

    setMessage([
      ...message, 
      { id: crypto.randomUUID(), text: addMessage },
    ]);
    setAddMessage("");
  };

  const handleDelete = (idToDelete) => {
    const newMessage = message.filter((item) => item.id !== idToDelete);
    setMessage(newMessage);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={addMessage}
            onChange={(event) => setAddMessage(event.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleMessage}>
          Submit
        </button>
      </div>
      <div className="board">
          {message.map((item) => (
            <div className="message" key={item.id}>
              <h1>{item.text}</h1>
              <button
                className="delete-button"
                onClick={() => handleDelete(item.id)}
              >
                x
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default MessageBoard;
