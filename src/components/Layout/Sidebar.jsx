import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../../css/layout.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/sidebar.css";

const removeJamo = (str) => str.replace(/[ㄱ-ㅎㅏ-ㅣ]/g, "");

function Sidebar() {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  const menu = [
    {
      title: "결제 관리",
      items: [
        { label: "대시보드", path: "/", icon: "bi-speedometer2" },
        { label: "거래 내역 리스트", path: "/payments", icon: "bi-card-list" },
        { label: "매출 분석", path: "/sales", icon: "bi-graph-up-arrow" },
      ],
    },
    {
      title: "가맹점 관리",
      items: [{ label: "가맹점 목록", path: "/merchants", icon: "bi-shop" }],
    },
  ];

  const normalize = (str) =>
    removeJamo(str).replace(/\s+/g, "").toLowerCase();

  const keyword = normalize(searchTerm);

  const filteredMenu = menu
    .map((group) => {
      const items = group.items.filter((item) => {
        const label = normalize(item.label);
        return label.includes(keyword); // 핵심
      });
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0 || keyword === "");

  return (
    <div className="sidebar">
      <div className="sidebar-header">(주)올페이즈</div>

      <div className="sidebar-search">
        <input
          type="text"
          placeholder="메뉴 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredMenu.map((group, gi) => (
        <ul key={gi} className="sidebar-menu">
          <li className="menu-group-title">{group.title}</li>

          {group.items.map((item, ii) => {
            const active = location.pathname === item.path;

            return (
              <li key={ii} className={`sidebar-item ${active ? "active" : ""}`}>
                <Link to={item.path}>
                  <i className={`bi ${item.icon}`}></i>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}

export default Sidebar;