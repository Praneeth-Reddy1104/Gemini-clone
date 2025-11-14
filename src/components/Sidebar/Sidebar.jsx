import React, { useState, useContext } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../Context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  
  const { onSent, prevPrompts, setRecentPrompt,newChat } = useContext(Context);
  const loadPrompt= async(promp)=>{
    setRecentPrompt(prompt)
    await onSent(prompt)
  }

  
  const handleRecentClick = (prompt) => {
    setRecentPrompt(prompt);
    onSent(prompt); 
  };

  return (
    <div className="sidebar">
      <div className="top">
        
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt="menu"
        />

       
        <div className="new-chat"onClick={() => {newChat();setRecentPrompt("");}}>
          <img src={assets.plus_icon} alt="new chat" />
          {extended && <p>New Chat</p>}
        </div>

        
        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>

            {Array.isArray(prevPrompts) && prevPrompts.length > 0 ? (
              prevPrompts.map((item, index) => (
                <div onClick={()=>{loadPrompt(item);handleRecentClick(item)}}
                  className="recent-entry"
                  key={index}
                >
                  
                  <img src={assets.message_icon} alt="message" />
                  <p>{item.slice(0, 18)}...</p>
                </div>
              ))
            ) : (
              <p className="no-recent">No recent chats</p>
            )}
          </div>
        )}
      </div>

      
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="" />
          {extended && <p>Help</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extended && <p>Activity</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="" />
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
