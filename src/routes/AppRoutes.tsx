import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import AdminHome from "../pages/admin/AdminHome";
import CoursesAdmin from "../pages/admin/CoursesAdmin";
import StudentsAdmin from "../pages/admin/StudentsAdmin";
import DegreeReqAdmin from "../pages/admin/DegreeReqAdmin";
import MessagesAdmin from "../pages/admin/MessagesAdmin";
import AdminsAdmin from "../pages/admin/AdminsAdmin";
import UserHome from "../pages/user/UserHome";
import DegreeReqUser from "../pages/user/DegreeReqUser";
import Login from "../pages/Login";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<UserHome />} />
      <Route path="/degree-reqs" element={<DegreeReqUser />} />

      {/* Admin Routes - Protected */}
      <Route
        path="/admin"
        element={
          <PrivateRoute adminOnly>
            <AdminHome />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <PrivateRoute adminOnly>
            <CoursesAdmin />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/students"
        element={
          <PrivateRoute adminOnly>
            <StudentsAdmin />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/degree-reqs"
        element={
          <PrivateRoute adminOnly>
            <DegreeReqAdmin />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/messages"
        element={
          <PrivateRoute adminOnly>
            <MessagesAdmin />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/admins"
        element={
          <PrivateRoute adminOnly>
            <AdminsAdmin />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
