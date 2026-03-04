import Navbar from "../components/Navbar.jsx";
import "../styles/ApplicationStatus.css";

export default function ApplicationStatus(){

  const student = {
    name: "Sri",
    cutoff: 175
  };

  const status = student.cutoff >= 130 ? "Approved" : "Not Approved";

  return(
    <>
      <Navbar />

      <div className="status-container">

        <div className="status-card">

          <h2>Application Status</h2>

          <table className="status-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Cutoff Mark</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>{student.name}</td>
                <td>{student.cutoff}</td>
                <td>{status}</td>
              </tr>
            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}