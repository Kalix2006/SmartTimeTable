import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function TimetableModal({ close }) {
  const [day, setDay] = useState("");
  const [subject, setSubject] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const colRef = collection(db, "timetable");
    await addDoc(colRef, { day, subject, time });
    alert("Entry added!");
    close();
  };

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5>Add Timetable Entry</h5>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Day"
              className="form-control mb-2"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="form-control mb-2"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Time"
              className="form-control mb-2"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-success me-2">
              Add
            </button>
            <button type="button" className="btn btn-secondary" onClick={close}>
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

