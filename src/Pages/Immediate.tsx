import React from "react";
import MessageForm from "../Components/MessageForm";
import ChannelList from "../Components/ChannelList";

const Immediate: React.FC = () => {
  return (
    <div className="schedule-container">
      <div className="schedule-inner">
         <MessageForm type="immediate" />
         <ChannelList/>
      </div>
    </div>
  );
};

export default Immediate;
