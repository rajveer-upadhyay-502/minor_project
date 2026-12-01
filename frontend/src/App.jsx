import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Dataset from './pages/Dataset';
import Training from './pages/Training';
import Results from './pages/Results';
import Prediction from './pages/Prediction';
import Guide from './pages/Guide';

export default function App() {
  const [datasetState, setDatasetState] = useState(null);
  const [trainingState, setTrainingState] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-black text-white flex flex-col">
        <Navbar />

        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          <main className="flex-1 overflow-y-auto p-5 md:p-8 max-w-7xl mx-auto w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/dataset"
                element={
                  <Dataset
                    datasetState={datasetState}
                    setDatasetState={setDatasetState}
                  />
                }
              />
              <Route
                path="/training"
                element={
                  <Training
                    datasetState={datasetState}
                    trainingState={trainingState}
                    setTrainingState={setTrainingState}
                  />
                }
              />
              <Route
                path="/results"
                element={<Results trainingState={trainingState} />}
              />
              <Route
                path="/prediction"
                element={
                  <Prediction
                    trainingState={trainingState}
                    datasetState={datasetState}
                  />
                }
              />
              <Route path="/guide" element={<Guide />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
