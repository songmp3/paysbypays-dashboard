import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../../css/layout.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/sidebar.css";

const removeJamo = (str) => str.replace(/[ㄱ-ㅎㅏ-ㅣ]/g, "");

function Sidebar() {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [openGroups, setOpenGroups] = useState({
    payment: true,
    merchant: true,
    admin: true,
  });
    const toggleGroup = (key) => {
    setOpenGroups((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

    const menu = [
        {
        key: "payment",
        title: "결제 관리",
        items: [
            { label: "대시보드", path: "/", icon: "bi-speedometer2" },
            { label: "거래 내역 리스트", path: "/payments", icon: "bi-card-list" },
            { label: "매출 분석", path: "/sales", icon: "bi-graph-up-arrow" },
        ],
        },
        {
        key: "merchant",
        title: "가맹점 관리",
        items: [
            { label: "가맹점 목록", path: "/merchants", icon: "bi-shop" }
        ],
        },
        {
        key: "admin",
        title: "관리자",
        items: [
            { label: "환경 설정", path: "/settings", icon: "bi-gear" }
        ],
        }
    ];

  const normalize = (str) =>
    removeJamo(str).replace(/\s+/g, "").toLowerCase();

  const keyword = normalize(searchTerm);

  const filteredMenu = menu
    .map((group) => {
      const items = group.items.filter((item) => {
        const label = normalize(item.label);
        return label.includes(keyword);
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

      {filteredMenu.map((group) => (
        <ul key={group.key} className="sidebar-menu">
          {/* 🔽 카테고리 헤더 + 접기 버튼 */}
          <li
            className="menu-group-title clickable"
            onClick={() => toggleGroup(group.key)}
          >
            {group.title}
            <i
              className={`bi ${
                openGroups[group.key] ? "bi-chevron-up" : "bi-chevron-down"
              }`}
              style={{ float: "right" }}
            ></i>
          </li>

          {/* 메뉴 아이템 */}
          {openGroups[group.key] &&
            group.items.map((item, ii) => {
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