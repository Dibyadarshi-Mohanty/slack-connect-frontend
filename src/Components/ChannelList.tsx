import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Styles/ChannelList.css'

interface Channel {
  id: string;
  name: string;
  is_channel: boolean;
  is_private: boolean;
  created: number;
}

const ChannelList: React.FC = () => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const response = await axios.get('https://slack-connect-backend-s25v.onrender.com/slack/channels');
        setChannels(response.data.channels);
      } catch (error) {
        console.error('Error fetching channels:', error);
      }
    };

    fetchChannels();
  }, []);

  const copyToClipboard = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="channel-container">
      <h2 className="channel-heading">Slack Public Channels</h2>
      <table className="channel-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Channel ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {channels.map((channel) => (
            <tr key={channel.id}>
              <td>{channel.name}</td>
              <td>{channel.id}</td>
              <td>
                <button
                  onClick={() => copyToClipboard(channel.id)}
                  className="copy-button"
                >
                  {copiedId === channel.id ? 'Copied!' : 'Copy Channel ID'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ChannelList;
