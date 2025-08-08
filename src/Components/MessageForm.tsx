import React, { useState } from "react";
import { api } from "../api";
import "../Styles/Form.css";

interface MessageFormProps {
  type: "immediate" | "schedule";
}

const MessageForm: React.FC<MessageFormProps> = ({ type }) => {
  const [channel, setChannel] = useState("");
  const [text, setText] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (type === "immediate") {
        const response = await api.post("/slack/send", { channel, text });
        if (response.data.success) {
          alert("Message sent successfully!");
        } else {
          setError(response.data.error || "Failed to send message");
        }
      } else {
        const response = await api.post("/slack/schedule", { 
          channel, 
          text, 
          send_at: new Date(dateTime).getTime() 
        });
        if (response.data) {
          alert("Message scheduled successfully!");
        }
      }
      
      setChannel("");
      setText("");
      setDateTime("");
    } catch (err: any) {
      console.error("Error:", err);
      setError(err.response?.data?.error || err.response?.data?.details || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <form className="form-card slide-up" onSubmit={handleSubmit}>
      <h2>{type === "immediate" ? "Send Immediate Message" : "Schedule a Message"}</h2>
      
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Slack Channel ID (e.g., C1234567890)"
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          required
        />
        <small style={{ color: "#666", display: "block", marginTop: "5px" }}>
          Use channel ID, not channel name. Format: C1234567890
        </small>
      </div>

      <textarea
        placeholder="Your message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      
      {type === "schedule" && (
        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          required
        />
      )}
      
      {error && (
        <div style={{ 
          color: "#d32f2f", 
          backgroundColor: "#ffebee", 
          padding: "10px", 
          borderRadius: "4px",
          marginBottom: "10px"
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : (type === "immediate" ? "Send Now" : "Schedule")}
      </button>
    </form>
    </>
  );
};

export default MessageForm;
