import React,{useState} from "react";
import "../styles/Dashboard.css";
import SidebarDash from "../components/SidebarDash";


function Dashboard() {
  // const [open, setOpen] = useState(null);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      
<SidebarDash/>
      {/* Main */}
      <main className="main-content">
        {/* Topbar */}
        <div className="topbar">
          <select>
            <option>All Outlets</option>
            <option>Outlet 1</option>
            <option>Outlet 2</option>
          </select>
          <div className="top-actions">
            <button>Export Data</button>
            <button>Create Zone</button>
            <span className="date">11th Sep</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="card"> 
            <h4>Total Sales</h4>
            <p>96,584.00</p>
          </div>
          <div className="card"> 
            <h4>Net Sales</h4>
            <p>84,435.91</p>
          </div>
          <div className="card"> 
            <h4>No. of Orders</h4>
            <p>259</p>
          </div>
          <div className="card"> 
            <h4>Expenses</h4>
            <p>0.00</p>
          </div>
          <div className="card"> 
            <h4>Cash Collection</h4>
            <p>0.00</p>
          </div>
          <div className="card"> 
            <h4>Online Sales</h4>
            <p>96,584.00</p>
          </div>
          <div className="card"> 
            <h4>Taxes</h4>
            <p>4,596.60</p>
          </div>
          <div className="card"> 
            <h4>Discounts</h4>
            <p>11,431.59</p>
          </div>
        </div>

        {/* Table */}
        <div className="table-section">
          <h3>Outlet Wise Statistics</h3>
          <table>
            <thead>
              <tr>
                <th>Outlet Name</th>
                <th>Orders</th>
                <th>Sales</th>
                <th>Net Sales</th>
                <th>Tax</th>
                <th>Discount</th>
                <th>Modified</th>
                <th>Re-Printed</th>
                <th>Waived Off</th>
                <th>Round Off</th>
                <th>Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Total</td>
                <td>259</td>
                <td>96,584.00</td>
                <td>84,435.91</td>
                <td>4,596.60</td>
                <td>11,431.59</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>13.49</td>
                <td>7,538.00</td>
              </tr>
              <tr>
                <td>Kail Ghata (Janakpuri)</td>
                <td>3</td>
                <td>1,442.00</td>
                <td>1,310.00</td>
                <td>65.50</td>
                <td>66.00</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>0.50</td>
                <td>66.00</td>
              </tr>
              <tr>
                <td>Kail Ghata (Sec-7, Dwarka)</td>
                <td>122</td>
                <td>50,255.00</td>
                <td>43,745.41</td>
                <td>2,393.26</td>
                <td>5,440.59</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>6.33</td>
                <td>4,110.00</td>
              </tr>
              <tr>
                <td>Kail Ghata (Uttam Nagar)</td>
                <td>134</td>
                <td>44,887.00</td>
                <td>39,380.50</td>
                <td>2,137.84</td>
                <td>5,981.00</td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>6.66</td>
                <td>3,362.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
