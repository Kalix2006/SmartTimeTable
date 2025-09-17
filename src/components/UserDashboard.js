import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function UserDashboard() {
  const [timetable, setTimetable] = useState([]);

  const fetchTimetable = async () => {
    const colRef = collection(db, "timetable");
    const data = await getDocs(colRef);
    setTimetable(data.docs.map((doc) => doc.data()));
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  return (
    <div>
      <h4>Your Timetable</h4>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Day</th>
            <th>Subject</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map((slot, i) => (
            <tr key={i}>
              <td>{slot.day}</td>
              <td>{slot.subject}</td>
              <td>{slot.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

