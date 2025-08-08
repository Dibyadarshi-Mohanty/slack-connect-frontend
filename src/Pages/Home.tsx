import React from "react";
import ConnectSlackHero from "../Components/ConnectSlackHero.tsx";

const Home: React.FC = () => {
  return (
    <div className="page-container">
      <ConnectSlackHero/>
      {/* <MessageForm type="immediate" /> */}
    </div>
  );
};

export default Home;
