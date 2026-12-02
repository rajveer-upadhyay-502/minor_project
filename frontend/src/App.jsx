import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Dataset from './pages/Dataset';
import Training from './pages/Training';
import Results from './pages/Results';
import Prediction from './pages/Prediction';
import Guide from './pages/Guide';
import Auth from './pages/Auth';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="p-12 border border-neutral-800 rounded-2xl bg-neutral-950 text-center text-xs text-neutral-400">
        Checking your workspace session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return children;
}

function AppContent() {
  const [datasetState, setDatasetState] = useState(null);
  const [trainingState, setTrainingState] = useState(null);
  const { user } = useAuth();

  // Clear in-memory workspace whenever signed-in user changes
  useEffect(() => {
    setDatasetState(null);
    setTrainingState(null);
  }, [user?.uid]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          datasetState={datasetState}
          setDatasetState={setDatasetState}
          setTrainingState={setTrainingState}
        />

        <main className="flex-1 overflow-y-auto p-5 md:p-8 max-w-7xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/guide" element={<Guide />} />
            <Route
              path="/dataset"
              element={
                <ProtectedRoute>
                  <Dataset
                    datasetState={datasetState}
                    setDatasetState={setDatasetState}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/training"
              element={
                <ProtectedRoute>
                  <Training
                    datasetState={datasetState}
                    trainingState={trainingState}
                    setTrainingState={setTrainingState}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/results"
              element={
                <ProtectedRoute>
                  <Results trainingState={trainingState} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/prediction"
              element={
                <ProtectedRoute>
                  <Prediction
                    trainingState={trainingState}
                    datasetState={datasetState}
                  />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
