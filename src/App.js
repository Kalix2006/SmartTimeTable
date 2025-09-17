import React from "react";
import Auth from "./components/Auth";
import AdminPanel from "./components/AdminPanel";
import ViewTimetable from "./components/ViewTimetable";
import useUserRole from "./hooks/useUserRole";

function App() {
  const role = useUserRole();

  return (
    <div>
      <h1 className="text-center mt-3">SmartTimeTable</h1>
      <Auth />   {/* login/sign-up */}

      {role === "admin" && <AdminPanel />}  {/* only admin sees this */}
      {role && <ViewTimetable />}           {/* all logged-in users see timetable */}
    </div>
  );
}

export default App;

