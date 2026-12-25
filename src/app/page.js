"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const[hours, setHours] = useState(1);
  const[isComplete, setCompleted] = useState(false);
  const [assignments, setAssignments] = useState([]);

    async function loadAssignments() {
    const response = await fetch("/api/assignment");
    const data = await response.json();

    if (response.ok) {
        setAssignments(data.rows);
    } else {
        console.log("Error loading assignments:", data);
    }
}

  useEffect(() => {
      loadAssignments();
  }, []);

  
  async function handleSubmit(){
    const response = await fetch("/api/assignment",{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
       due_date : date,
       assignment :name,
       hours : hours,
       completed : isComplete
      })
    });

    const data = await response.json();

    if(response.ok) {
      alert("Assignment added!");
      setShowForm(false);
      setName("");
      setDate("");
      setHours(0);
      setCompleted(false);

      await loadAssignments();
    }else{
      alert("Something went wrong!");
    }
  }
  return (
    <div>
      <h1>Audrey's Assignment Tracker</h1>

      <h2>Welcome!</h2>
      <p>Keep track of your school assignments in one place.</p>

    <h2>My Assignments</h2>

    <ul>
        {assignments.map((assignment) => (
            <li key={assignment.id}>
                <strong>{assignment.assignment_name}</strong>
                {" "} — Due: {assignment.due_date}
                {" "} — Hours: {assignment.hours}
                {" "} — Completed: {assignment.is_complete ? "Yes" : "No"}
            </li>
        ))}
    </ul>

      <button onClick={() => setShowForm(true)}> 
        Add Assignment
        </button>

        {showForm && (
          <div>
                 <h2>New Assignment</h2>

          <div>
            <label>Assignment Name</label>
            <input
                type = "text"
                value = {name}
                onChange = {(event) => setName(event.target.value)}
                placeholder = "Enter assignment name"
            />
          </div> 

          <div>
            <label>Due Date</label>
            <input
                type = "date"
                value = {date}
                onChange = {(event) => setDate(event.target.value)}
            />
          </div>

          <div>
            <label>Estimated Completion Hours</label>
            <input
                type = "number"
                value = {hours}
                onChange = {(event) => setHours(Number(event.target.value))}
                placeholder = "Enter assignment hours"
            />
          </div>

          <div>
            <label>
            <input
                type = "checkbox"
                checked = {isComplete}
                onChange = {(event) => setCompleted(event.target.checked)}
            />
            Is Completed
            </label>
          </div>
          
          <button 
          type = "button"
          onClick={() => setShowForm(false)}>
            Cancel
          </button>
          

      <button
        type="button"
        onClick={handleSubmit}
        style={{ marginLeft: "12px" }}
    >
        Submit Assignment
    </button>
                </div>

      
            )
       
        }

    </div>
  );
}