import React, { useState, useEffect } from "react";
import "./student.css";

function StudentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("studentsData");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("studentsData", JSON.stringify(students));
  }, [students]);

  const addStudent = () => {
    if (!name || !email || !phone || !course) {
      alert("Please fill all the fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      email,
      phone,
      course,
    };

    setStudents([...students, newStudent]);
    setName("");
    setEmail("");
    setPhone("");
    setCourse("");
  };

  const deleteStudent = (id) => {
    const filtered = students.filter((stu) => stu.id !== id);
    setStudents(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-blue-400 to-green-500 flex items-center justify-center p-6">




      <div className="w-full max-w-md bg-white/40 backdrop-blur-2xl p-6 rounded-3xl shadow-2xl border border-white/30 fade-in">
        
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700 drop-shadow-md">
          Student Form
        </h1>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="inputBox"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="inputBox"
        />

        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter your Phone"
          className="inputBox"
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="inputBox"
        >
          <option value="">Select Course</option>
          <option value="React js">React js</option>
          <option value="Node js">Node js</option>
          <option value="Angular">Angular</option>
          <option value="Vue js">Vue js</option>
          <option value="Java">Java</option>
          <option value="Cpp">Cpp</option>
          <option value="Python">Python</option>
        </select>

        <button
          onClick={addStudent}
          className="w-full bg-blue-500 text-white py-3 rounded-xl shadow-xl hover:bg-blue-600 hover:shadow-blue-400/50 active:scale-95 transition-all duration-300 glow"
        >
          Add Student
        </button>

        <h2 className="text-xl font-bold mt-6 mb-2 border-b-2 border-blue-500 pb-2">
         Students list
        </h2>

        <div className="mt-3 space-y-3">
          {students.map((s) => (
            <div
              key={s.id}
              className="w-full bg-white/60 backdrop-blur-xl text-black py-4 px-5 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-white/50 pop"
            >
              <p><strong>Name:</strong> {s.name}</p>
              <p><strong>Email:</strong> {s.email}</p>
              <p><strong>Phone:</strong> {s.phone}</p>
              <p><strong>Course:</strong> {s.course}</p>

              <button
                onClick={() => deleteStudent(s.id)}
                className="mt-3 bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600 transition-all"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default StudentForm;