import { useState } from "react";
import "../styles/AdminPage.css";
import AdminNav from "../components/AdminNav.jsx";
export default function AdminPage(){

  const [applications,setApplications] = useState([
    {id:"APP101",name:"Arun Kumar",course:"Computer Science",cutoff:178,status:"Pending"},
    {id:"APP102",name:"Priya",course:"Mechanical",cutoff:165,status:"Pending"},
    {id:"APP103",name:"Rahul",course:"IT",cutoff:182,status:"Pending"}
  ]);

  function updateStatus(index,newStatus){
    const updated = [...applications];
    updated[index].status = newStatus;
    setApplications(updated);
  }

  return(

    <>
    <AdminNav />
   
<div className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Applications</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Approved</h3>
          <p>65</p>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <p>40</p>
        </div>

        <div className="card">
          <h3>Rejected</h3>
          <p>15</p>
        </div>

      </div>

      <div className="recent-applications">

        <h2>Recent Applications</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>APP101</td>
              <td>Arun</td>
              <td>CSE</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td>APP102</td>
              <td>Priya</td>
              <td>IT</td>
              <td>Approved</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
      

    </>
  );
}