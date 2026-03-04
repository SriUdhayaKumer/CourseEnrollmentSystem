import { useState } from "react";
import "../styles/CutOffCalculator.css";
import logo from '../assets/Logo.webp'
export default function CutoffCard() {

  const [group, setGroup] = useState("");
  const [math, setMath] = useState("");
  const [physics, setPhysics] = useState("");
  const [chemistry, setChemistry] = useState("");
  const [biology, setBiology] = useState("");
  const [cutoff, setCutoff] = useState("");
  const [message, setMessage] = useState("");
function calculateCutoff(e){
  e.preventDefault();

  let m = Number(math);
  let p = Number(physics);
  let c = Number(chemistry);
  let b = Number(biology);

  let result = 0;

  if(group === "engineering"){
    result = m + (p/2) + (c/2);
  }

  if(group === "medical"){
    result = b + (p/2) + (c/2);
  }

  let finalCutoff = result.toFixed(2);
  setCutoff(finalCutoff);

  if(result > 130){
    setMessage("You are eligible for our college");
  } else {
    setMessage("You are not eligible for our college");
  }
}

  return (
    <div className="cutoff-calculator">

      <div className="cutoff-card">

       
        <div className="cutoff-left">
          <img 
            src={logo}
            alt="student"
          />
          <h3>Check Your Cutoff</h3>
          <p>
            Enter your subject marks and instantly find your
            eligibility cutoff for Engineering or Medical courses.
          </p>
        </div>

      
        <div className="cutoff-right">

          <h3>Cutoff Calculator</h3>

          <form onSubmit={calculateCutoff}>

            <select required onChange={(e)=>setGroup(e.target.value)}>
              <option value="">Select Field</option>
              <option value="engineering">Engineering</option>
              <option value="medical">Medical</option>
            </select>

            {group === "engineering" && (
              <>
                <input type="number" placeholder="Maths" required onChange={(e)=>setMath(e.target.value)} />
                <input type="number" placeholder="Physics" required onChange={(e)=>setPhysics(e.target.value)} />
                <input type="number" placeholder="Chemistry" required onChange={(e)=>setChemistry(e.target.value)} />
              </>
            )}

            {group === "medical" && (
              <>
                <input type="number" placeholder="Biology" required onChange={(e)=>setBiology(e.target.value)} />
                <input type="number" placeholder="Physics" required onChange={(e)=>setPhysics(e.target.value)} />
                <input type="number" placeholder="Chemistry" required onChange={(e)=>setChemistry(e.target.value)} />
              </>
            )}

            <button type="submit">Calculate</button>

            {cutoff && <h4>Cutoff: {cutoff}</h4>}
            {message && <p>{message}</p>}
          </form>

        </div>

      </div>

    </div>
  );
}