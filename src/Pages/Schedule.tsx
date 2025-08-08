import React from "react";
import MessageForm from "../Components/MessageForm";
import ScheduledMessages from "../Components/ScheduledMessages";
import ChannelList from "../Components/ChannelList";

const Schedule: React.FC = () => {
  return (
    <div className="schedule-container">
      <div className="schedule-inner">
         <MessageForm type="schedule" />
         <ChannelList/>
      </div>
     
      <ScheduledMessages />
    </div>
  );
};

export default Schedule;
