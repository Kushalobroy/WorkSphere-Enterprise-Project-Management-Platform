
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-10">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-500">
        This module is under development.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/projects" element={<ComingSoon title="Projects" />} />
          <Route path="/tasks" element={<ComingSoon title="My Tasks" />} />
          <Route path="/calendar" element={<ComingSoon title="Calendar" />} />
          <Route path="/team" element={<ComingSoon title="Team" />} />
          <Route path="/reports" element={<ComingSoon title="Reports" />} />
        </Route>

        <Route
          path="*"
          element={<div className="p-10">404 - Page Not Found</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
