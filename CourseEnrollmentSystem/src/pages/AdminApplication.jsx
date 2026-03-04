import { useState } from "react";
import "../styles/AdminApplication.css";

import AdminNav from "../components/AdminNav.jsx";

export default function AdminApplication(){

  const [applications] = useState([
    {id:"APP101",name:"Arun Kumar",course:"Computer Science",cutoff:178,status:"Pending"},
    {id:"APP102",name:"Priya",course:"Mechanical",cutoff:165,status:"Approved"},
    {id:"APP103",name:"Rahul",course:"IT",cutoff:182,status:"Pending"},
    {id:"APP104",name:"Sneha",course:"ECE",cutoff:170,status:"Rejected"}
  ]);

  return(

    <>

    <AdminNav />
    <div className="applications-container">

      <h2>Student Applications</h2>

      <table className="applications-table">

        <thead>
          <tr>
            <th>Application ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Cutoff</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app)=>(
            <tr key={app.id}>
              <td>{app.id}</td>
              <td>{app.name}</td>
              <td>{app.course}</td>
              <td>{app.cutoff}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
    </>
  );
}