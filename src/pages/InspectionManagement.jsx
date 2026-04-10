import Header from "../components/layout/header";
import Sidebar from "../components/layout/sidebar";
import InspectionManagement from "../components/management";

function Dashboard() {
  return (
  <div className="app-wrapper">


      <Sidebar />
      
      <div className="app-content">

        <div>

       
        <Header />
        <main>
             <InspectionManagement />
        </main>
       
      </div>
       </div>
    </div>
  );
}

export default Dashboard;