import Header from "../components/layout/header";
import Sidebar from "../components/layout/sidebar";
import CreateInspection from "../components/create";

function Dashboard() {
  return (
  <div className="app-wrapper">


      <Sidebar />
      
      <div className="app-content">

        <div>

       
        <Header />
        <main>
             <CreateInspection />
        </main>
       
      </div>
       </div>
    </div>
  );
}

export default Dashboard;