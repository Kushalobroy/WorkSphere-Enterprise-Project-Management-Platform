
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

// Layout
import MainLayout from "./layouts/MainLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import Projects from "./features/projects/pages/Projects";
import ProjectDetails from "./features/projects/pages/ProjectDetails";
import Tasks from "./features/tasks/pages/Tasks";
import TaskDetails from "./features/tasks/pages/TaskDetails";
import Calendar from "./features/calendar/pages/Calendar";
import Team from "./features/team/pages/Team";
import Notifications from "./features/notifications/pages/Notifications";

import Settings from "./features/settings/pages/Settings";

// Authentication
import { AuthProvider } from "./features/auth/context/AuthContext";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import ForgotPassword from "./features/auth/pages/ForgotPassword";

// Protected Route
import ProtectedRoute from "./routes/ProtectedRoute";
import Reports from "./features/reports/pages/Reports";

// Coming Soon Component
// function ComingSoon({ title }: { title: string }) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white p-10">
//       <h1 className="text-2xl font-bold">{title}</h1>

//       <p className="mt-2 text-slate-500">
//         This module is under development.
//       </p>
//     </div>
//   );
// }

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public Authentication Routes */}
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/forgot-password" element={<ForgotPassword />}/>

          {/* Protected Application Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>

              {/* Default Route */}
              <Route path="/" element={<Navigate to="/dashboard" replace />}/>

              {/* Dashboard */}
              <Route path="/dashboard" element={<Dashboard />}/>

              {/* Other Modules */}
              <Route path="/projects" element={<Projects  />} />
              <Route path="/projects/:projectId" element={<ProjectDetails />} />

              <Route path="/tasks" element={<Tasks/>}/>
              <Route path="/tasks/:taskId" element={<TaskDetails />} />

              <Route path="/calendar" element={<Calendar />} />

              <Route path="/team" element={<Team />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div className="p-10">
                404 - Page Not Found
              </div>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
