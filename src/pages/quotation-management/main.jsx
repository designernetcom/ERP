import Header from "../../components/layout/header";
import Sidebar from "../../components/layout/sidebar";
import Main from "../quotation-management/sections/main"

function Dashboard(){
  return(
    <>
      <div className="app-wrapper">


      <Sidebar />
      
      <div className="app-content">

        <div>

       
        <Header />
        <main>
             <Main />
        </main>
       
      </div>
       </div>
    </div>
    
    </>
  );
}

export default Dashboard;