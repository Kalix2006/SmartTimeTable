import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function AdminPanel() {
  const [day, setDay] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [courseId, setCourseId] = useState("");
  const [facultyId, setFacultyId] = useState("");
  const [roomId, setRoomId] = useState("");

  const handleAdd = async () => {
    try {
      await addDoc(collection(db, "timetable"), {
        day,
        timeSlot,
        courseId,
        facultyId,
        roomId
      });
      alert("Timetable entry added!");
      setDay(""); setTimeSlot(""); setCourseId(""); setFacultyId(""); setRoomId("");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Admin Panel</h2>
      <input className="form-control mb-2" placeholder="Day" value={day} onChange={(e) => setDay(e.target.value)} />
      <input className="form-control mb-2" placeholder="Time Slot" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} />
      <input className="form-control mb-2" placeholder="Course ID" value={courseId} onChange={(e) => setCourseId(e.target.value)} />
      <input className="form-control mb-2" placeholder="Faculty ID" value={facultyId} onChange={(e) => setFacultyId(e.target.value)} />
      <input className="form-control mb-2" placeholder="Room ID" value={roomId} onChange={(e) => setRoomId(e.target.value)} />
      <button className="btn btn-success" onClick={handleAdd}>Add Timetable</button>
    </div>
  );
}

export default AdminPanel;

