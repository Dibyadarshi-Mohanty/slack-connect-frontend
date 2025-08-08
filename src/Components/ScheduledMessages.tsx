import React, { useEffect, useState } from "react";
import { api } from "../api";
import "../Styles/Table.css";

interface ScheduledMessage {
  _id: string;
  channel: string;
  text: string;
  send_at: number;
  status: string;
}

const ScheduledMessages: React.FC = () => {
  const [messages, setMessages] = useState<ScheduledMessage[]>([]);

  const fetchMessages = async () => {
    const res = await api.get("/slack/scheduled");
    setMessages(res.data);
  };

  const cancelMessage = async (id: string) => {
    await api.delete(`/slack/scheduled/${id}`);
    fetchMessages();
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="table-container fade-in">
      <h2>📅 Scheduled Messages</h2>
      <table>
        <thead>
          <tr>
            <th>Channel</th>
            <th>Message</th>
            <th>Send At</th>
            <th>Status</th>
            <th>Cancel</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((msg) => (
            <tr key={msg._id}>
              <td>{msg.channel}</td>
              <td>{msg.text}</td>
              <td>{new Date(msg.send_at).toLocaleString()}</td>
              <td>{msg.status}</td>
              <td>
                {msg.status === "pending" && (
                  <button onClick={() => cancelMessage(msg._id)}>Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduledMessages;
