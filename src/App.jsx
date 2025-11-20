import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard/Dashboard";
import Layout from "./components/Layout/Layout";
import PaymentsList from "./pages/Payments/PaymentsList";
import MerchantList from "./pages/Merchants/MerchantList";
import MerchantDetail from "./pages/Merchants/MerchantDetail";
import SalesAnalytics from "./pages/Sales/SalesAnalytics";


function App() {
    return (
        <BrowserRouter>
          <Layout>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/payments" element={<PaymentsList />} />
                <Route path="/merchants" element={<MerchantList />} />
                <Route path="/merchants/:mchtCode" element={<MerchantDetail />} />
                <Route path="/sales" element={<SalesAnalytics />} />
            </Routes>
          </Layout>
        </BrowserRouter>
    );
}

export default App;