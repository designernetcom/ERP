import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <nav>
      {/* LOGO */}
      <div className="app-logo">
        <Link className="logo d-inline-block" to="/">
          <img
            alt="logo"
            src="https://www.netcom-india.com/images/logo.jpg"
          />
        </Link>

        <span className="bg-light-primary toggle-semi-nav">
          <i className="ti ti-chevrons-right f-s-20"></i>
        </span>
      </div>

      <div className="app-nav" id="app-simple-bar">
        <ul className="main-nav p-0 mt-2" id="sidebar-menu">


             {/* QUOTATION & ORDER */}
          <li className="menu-title">
            <span>Lead & CRM</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#Lead-menu">
               <i className="iconoir-user-plus"></i> Lead Management
            </a>

            <ul
              className="collapse "
              id="Lead-menu"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/lead-generation">Lead Management</Link>
              </li>
              <li>
                <Link to="/opportunities">Opportunities</Link>
              </li>
              <li>
                <Link to="/create-quotation">
                  Follow-ups

                </Link>
              </li>
              {/* <li>
                <Link to="/sales-order">Sales Orders</Link>
              </li> */}
            </ul>
          </li>


                 {/* QUOTATION & ORDER */}
          <li className="menu-title">
            <span>Sales Manager</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#sales-manager-menu">
               <i className="iconoir-stats-up-square"></i>
 Sales Manager
            </a>

            <ul
              className="collapse "
              id="sales-manager-menu"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/sales-manager"> Manager Dashboard</Link>
              </li>
              {/* <li>
                <Link to="/purchase-requests">Purchase Requests</Link>
              </li> */}
              {/* <li>
                <Link to="/create-quotation">
                  Create Quotation

                </Link>
              </li>
              <li>
                <Link to="/sales-order">Sales Orders</Link>
              </li> */}
            </ul>
          </li>



          {/* QUOTATION & ORDER */}
          <li className="menu-title">
            <span>Quotation & Order</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#quotation-menu">
              <i className="iconoir-page-edit"></i>
 Quotation & Order
            </a>

            <ul
              className="collapse show"
              id="quotation-menu"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/quotation-management">Quotation Management</Link>
              </li>
              {/* <li>
                <Link to="/purchase-requests">Proforma Invoice</Link>
              </li> */}
              <li>
                <Link to="/create-quotation">
                  Create Quotation

                </Link>
              </li>
               <li>
                <Link to="/proforma-invoice">
                  Proforma Invoice

                </Link>
              </li>
              <li>
                <Link to="/sales-order">Sales Orders</Link>
              </li>
            </ul>
          </li>

          {/* PRODUCTION PLANNING */}
          <li className="menu-title">
            <span>Production Planning</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#production-menu">
              <i className="iconoir-industry"></i>
 Production Planning
            </a>

            <ul
              className="collapse"
              id="production-menu"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/production-planning">Production Management</Link>
              </li>
              <li>
                <Link to="/purchase-requests">Purchase Requests</Link>
              </li>
              <li>
                <Link to="/supervisor-assignment">
                  Supervisor Assignment
                </Link>
              </li>
              <li>
                <Link to="/stock-check">Stock Check</Link>
              </li>
            </ul>
          </li>

          {/* QUALITY CONTROL */}
          <li className="menu-title">
            <span>Quality Control</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#qc-dashboard">
              <i className="iconoir-check-circle"></i>
QC Dashboard
            </a>

            <ul
              className="collapse"
              id="qc-dashboard"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/">Overview</Link>
              </li>
              <li>
                <Link to="/InspectionManagement">
                  Inspection Management
                </Link>
              </li>
              <li>
                <Link to="/CreateInspection">
                  Create Inspection
                </Link>
              </li>
            </ul>
          </li>

          {/* BILLING / INVOICE */}
          <li className="menu-title">
            <span>Billing / Invoice</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#billing-menu">
              <i className="iconoir-truck"></i> Billing
            </a>

            <ul
              className="collapse"
              id="billing-menu"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/all-invoices">All Invoices</Link>
              </li>
              <li>
                <Link to="/generate-invoice">Generate Invoice</Link>
              </li>
            </ul>
          </li>

          {/* PAYMENT */}
          <li className="menu-title">
            <span>Payment</span>
          </li>

          <li>
            <a data-bs-toggle="collapse" href="#payment-menu">
              <i className="iconoir-wallet"></i> Payment Management
            </a>

            <ul
              className="collapse"
              id="payment-menu"
              data-bs-parent="#sidebar-menu"
            >
              <li>
                <Link to="/payment-dashboard">Payment Dashboard</Link>
              </li>
              <li>
                <Link to="/payment-history">Payment History</Link>
              </li>
              <li>
                <Link to="/pending-payments">Pending Payments</Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      {/* SIDE NAV ARROWS */}
      <div className="menu-navs">
        <span className="menu-previous">
          <i className="ti ti-chevron-left"></i>
        </span>

        <span className="menu-next">
          <i className="ti ti-chevron-right"></i>
        </span>
      </div>
    </nav>
  );
}

export default Sidebar;