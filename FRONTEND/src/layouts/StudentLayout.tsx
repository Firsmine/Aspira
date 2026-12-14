import { Outlet } from "react-router-dom";
import StudentNavbar from "../components/StudentNavbar";
import StudentFooter from "../components/StudentFooter";

function StudentLayout() {
  return (
    <div className="student-layout">
      <StudentNavbar />

      <main className="student-content">
        <Outlet />
      </main>
      <StudentFooter />
    </div>
  );
}

export default StudentLayout;
