import Header from "../components/layout/header";
import Sidebar from "../components/layout/sidebar";
import Createinvoice from "../components/create-invoice";

function Dashboard() {
  return (
  <div className="app-wrapper">


      <Sidebar />
      
      <div className="app-content">

        <div>

       
        <Header />
        <main>
             <Createinvoice />
        </main>
       
      </div>
       </div>
    </div>
  );
}

export default Dashboard;