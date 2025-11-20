import Header from "./Header";
import Sidebar from "./Sidebar";
import "../../css/layout.css";

export default function Layout({ children }) {
    return (
        <div className="layout">
            <Sidebar />

            <div className="layout-body">
                <Header />

                <main className="content">
                        {children}

                </main>
            </div>
        </div>
    );
}