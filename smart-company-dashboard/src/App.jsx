import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import { ProjectProvider } from "./context/ProjectContext.jsx";
import Loading from "./components/Loading.jsx";
import Navbar from "./components/Navbar.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));

function Protected({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <ProjectProvider>
            <Navbar />
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/projects" element={
                  <Protected>
                    <ProjectsPage />
                  </Protected>
                } />
                <Route path="/dashboard" element={
                  <Protected>
                    <Dashboard />
                  </Protected>
                } />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Suspense>
          </ProjectProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
