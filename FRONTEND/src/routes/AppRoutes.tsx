import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/Student/HomePage";
import SubmitAspirationPage from "../pages/Student/SubmitAspirationPage";
import TrackAspirationPage from "../pages/Student/TrackAspirationPage";

import StudentLayout from "../layouts/StudentLayout";
import AdminLayout from "../layouts/AdminLayout";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<StudentLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/submit" element={<SubmitAspirationPage />} />
          <Route path="/track" element={<TrackAspirationPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          {/* <Route path="dashboard" element={<DashboardPage />} /> */}
          {/* <Route path="aspirations" element={<AspirationListPage />} /> */}
          {/* <Route path="reports" element={<ReportPage />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
