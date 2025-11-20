import { useState } from "react";
import "../../css/settings.css";
import "../../css/merchantList.css"
import { useEffect } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);

  const [radius, setRadius] = useState("보통");
  const [fontSize, setFontSize] = useState("보통");

  const [openRadius, setOpenRadius] = useState(false);
  const [openFontSize, setOpenFontSize] = useState(false);

  const [notiFail, setNotiFail] = useState(true);
  const [notiNewStore, setNotiNewStore] = useState(false);
  const [notiSettlement, setNotiSettlement] = useState(true);

  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

    useEffect(() => {
    const saved = localStorage.getItem("dark");
    if (saved === "true") setDarkMode(true);
    }, []);

    useEffect(() => {
    localStorage.setItem("dark", darkMode);
    }, [darkMode]);

    useEffect(() => {
    if (darkMode) {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
    }, [darkMode]);
    return (
    <div className="settings-container">
      <h2 className="settings-title">설정 (Settings)</h2>

      <div className="settings-card">
        <h3>프로필 정보</h3>

        <div className="profile-row">
          <img
            src="https://via.placeholder.com/70"
            alt="profile"
            className="profile-img"
          />
          <div>
            <p className="profile-name">관리자 이름: 페이즈</p>
            <p className="profile-email">admin@pays.com</p>
          </div>
        </div>

        <button className="settings-btn profile-edit-btn">정보 수정</button>
      </div>

      <div className="settings-card">
        <h3>UI / 테마 설정</h3>

        <div className="settings-item">
          <span>다크 모드</span>
          <label className="switch">
            <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="settings-item">
          <span>카드 둥근 정도</span>

          <div className="custom-select">
            <div
              className="custom-select-trigger"
              onClick={() => setOpenRadius(!openRadius)}
            >
              {radius}
              <span className="arrow">▼</span>
            </div>

            {openRadius && (
              <div className="custom-options">
                {["작게", "보통", "크게"].map((v) => (
                  <div
                    key={v}
                    className={`custom-option ${
                      radius === v ? "selected" : ""
                    }`}
                    onClick={() => {
                      setRadius(v);
                      setOpenRadius(false);
                    }}
                  >
                    {v}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="settings-item">
          <span>글꼴 크기</span>

          <div className="custom-select">
            <div
              className="custom-select-trigger"
              onClick={() => setOpenFontSize(!openFontSize)}
            >
              {fontSize}
              <span className="arrow">▼</span>
            </div>

            {openFontSize && (
              <div className="custom-options">
                {["작게", "보통", "크게"].map((v) => (
                  <div
                    key={v}
                    className={`custom-option ${
                      fontSize === v ? "selected" : ""
                    }`}
                    onClick={() => {
                      setFontSize(v);
                      setOpenFontSize(false);
                    }}
                  >
                    {v}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- 알림 설정 --- */}
      <div className="settings-card">
        <h3>알림 설정</h3>

        <div className="settings-item">
          <span>결제 실패 알림</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={notiFail}
              onChange={() => setNotiFail(!notiFail)}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="settings-item">
          <span>신규 가맹점 등록 알림</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={notiNewStore}
              onChange={() => setNotiNewStore(!notiNewStore)}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="settings-item">
          <span>정산 예정 알림</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={notiSettlement}
              onChange={() => setNotiSettlement(!notiSettlement)}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>

      <div className="settings-card">
        <h3>데이터 관리</h3>

        <button
          className="settings-btn"
          onClick={() => showToast("캐시가 초기화되었습니다.")}
        >
          캐시 초기화
        </button>

        <button
          className="settings-btn"
          onClick={() => showToast("데이터를 새로 불러왔습니다.")}
        >
          데이터 새로고침
        </button>
      </div>

      <div className="settings-card">
        <h3>서비스 정보</h3>
        <p>버전: 1.0.0</p>

        <button
          className="settings-btn"
          onClick={() =>
            window.open("https://github.com/songmp3/paysbypays-dashboard")
          }
        >
          GitHub Repo 바로가기
        </button>

        <button
          className="settings-btn"
          onClick={() =>
            window.open("https://recruit.paysbypays.com/swagger-ui/index.html")
          }
        >
          Swagger API 문서
        </button>

        {toast && <div className="toast show">{toast}</div>}
      </div>
    </div>
  );
}