import AdminNav from "../components/AdminNav.jsx"
import "../styles/AdminStudent.css";

export default function AdminStudent(){

  const students = [
    {id:"APP101",name:"Arun Kumar",course:"Computer Science",cutoff:178},
    {id:"APP102",name:"Priya",course:"Mechanical",cutoff:165},
    {id:"APP103",name:"Rahul",course:"Information Technology",cutoff:182},
    {id:"APP104",name:"Sneha",course:"ECE",cutoff:170}
  ];

  return(
    <>
      <AdminNav />

      <div className="students-container">

        <h2>Students List</h2>

        <table className="students-table">

          <thead>
            <tr>
              <th>Application ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Cutoff</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student)=>(
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>{student.cutoff}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </>
  );
}