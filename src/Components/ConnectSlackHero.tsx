import React from "react";
import "../Styles/ConnectSlackHero.css";

const ConnectSlackHero: React.FC = () => {
  const connectSlack = () => {
    window.location.href = `https://slack.com/oauth/v2/authorize?client_id=${
      import.meta.env.VITE_SLACK_CLIENT_ID
    }&scope=chat:write,channels:read,groups:read,im:read,mpim:read&redirect_uri=${
      import.meta.env.VITE_SLACK_REDIRECT_URI
    }`;
  };

  return (
    <section className="hero fade-in">
      <div className="hero-left">
        <p className="hero-subtitle">SEAMLESS COMMUNICATION</p>
        <h1 className="hero-title">
          Connect your <span>Slack workspace</span> effortlessly
        </h1>
        <p className="hero-description">
          Manage messages, schedule posts, and stay connected with your team — all in one place.
          Our Slack Connect integration helps you boost productivity and keep everyone on the same page.
        </p>
        <button className="hero-btn bounce" onClick={connectSlack}>
          Connect to Slack
        </button>
      </div>

      <div className="hero-right">
        <img
          src="image1.1.png"
          alt="Slack Illustration"
          className="hero-image"
        />
      </div>
    </section>
  );
};

export default ConnectSlackHero;
