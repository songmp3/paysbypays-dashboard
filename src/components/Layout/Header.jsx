import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  const notifications = [
    { id: 1, text: "1건의 새로운 결제 알림이 있습니다." },
    { id: 2, text: "가맹점 MCHT-TRAVEL-001에서 결제가 승인되었습니다." },
  ];

  return (
    <div className="header">
      <div className="header-right">
        
        <div className="header-icon" onClick={() => setOpen(!open)}>
          <i className="bi bi-bell"></i>
          <span className="notif-dot"></span>
        </div>

        <div className="header-profile">
          <div className="profile-img">
            <i className="bi bi-person-fill"></i>
          </div>
          <span className="profile-name">올페이즈 님</span>
        </div>
      </div>

      {open && (
        <div className="notif-dropdown">
          <h4>알림</h4>
          <ul>
            {notifications.map((n) => (
              <li key={n.id}>{n.text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}