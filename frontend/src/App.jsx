import { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    window.location.reload();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <br /><br />

        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <br /><br />

        <input
          placeholder="Course"
          onChange={(e) => setForm({ ...form, course: e.target.value })}
        />
        <br /><br />

        <button type="submit">Add Student</button>
      </form>

      <hr />

      <h2>Students</h2>

      {students.map((s) => (
        <div key={s.id}>
          <b>{s.name}</b> - {s.email} - {s.course}
        </div>
      ))}
    </div>
  );
}

export default App;