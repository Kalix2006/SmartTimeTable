import React from "react";
import { db } from "../firebase";
import { collection } from "firebase/firestore";
import { useCollection } from "react-firebase-hooks/firestore";

function ViewTimetable() {
  const [snapshot, loading, error] = useCollection(collection(db, "timetable"));

  if (loading) return <p>Loading timetable...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="container mt-5">
      <h2>View Timetable</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Day</th>
            <th>Time</th>
            <th>Course</th>
            <th>Faculty</th>
            <th>Room</th>
          </tr>
        </thead>
        <tbody>
          {snapshot.docs.map(doc => (
            <tr key={doc.id}>
              <td>{doc.data().day}</td>
              <td>{doc.data().timeSlot}</td>
              <td>{doc.data().courseId}</td>
              <td>{doc.data().facultyId}</td>
              <td>{doc.data().roomId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewTimetable;

