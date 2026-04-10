import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Quality-Dashboard/dashboard";
import Createinspection from "./pages/Createinspection";
import InspectionManagement from "./pages/InspectionManagement";
import Createinvoice from "./pages/generate-invoice";
import AllInvoices from "./pages/all-invoices";
import ProductionPlanning from "./pages/production-planning/main";
import PaymentManagement from "./pages/payment-management/main";
import QuotationManagement from "./pages/quotation-management/main";
import CreateQuotation from "./pages/create-quotation/main";
import LeadGeneration from "./pages/lead-generation/main";
import SalesManager from "./pages/sales-manager/main";
import ProformaInvoice from "./pages/proforma-invoice/main";
import Opportunities from "./pages/opportunities/main";
import Purchase from "./pages/purchase/main";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/CreateInspection" element={<Createinspection />} />
        <Route path="/InspectionManagement" element={<InspectionManagement />} />
        <Route path="/all-invoices" element={<AllInvoices />} />
        <Route path="/generate-invoice" element={<Createinvoice />} />
        <Route path="/payment-dashboard" element={<PaymentManagement />} />
        <Route path="/production-planning" element={<ProductionPlanning />} />
        <Route path="/quotation-management" element={<QuotationManagement />} />
        <Route path="/create-quotation" element={<CreateQuotation />} />
        <Route path="/lead-generation" element={<LeadGeneration />} />
        <Route path="/sales-manager" element={<SalesManager />} />
        <Route path="/proforma-invoice" element={<ProformaInvoice />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/purchase" element={<Purchase />} />
      </Routes>
    </Router>
  );
}

export default App;