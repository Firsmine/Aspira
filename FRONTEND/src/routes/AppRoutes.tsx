import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/Student/HomePage";
import SubmitAspirationPage from "../pages/Student/SubmitAspirationPage";
import TrackAspirationPage from "../pages/Student/TrackAspirationPage";
import AdminDashboardPage from "../pages/Admin/AdminDashboard";
import AdminAspirationManagementPage from "../pages/Admin/AdminAspirationManagement";
import AdminAspirationDetailPage from "../pages/Admin/AdminAspirationDetail";
import AdminLoginPage from "../pages/Admin/AdminLogin";

import StudentLayout from "../layouts/StudentLayout";
import AdminLayout from "../layouts/AdminLayout";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Routes>
        <Route element={<StudentLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/submit" element={<SubmitAspirationPage />} />
          <Route path="/track" element={<TrackAspirationPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route
            path="aspirations"
            element={<AdminAspirationManagementPage />}
          />
          <Route path="reports" element={<AdminAspirationDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
