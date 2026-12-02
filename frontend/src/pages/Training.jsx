import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PlayCircle, AlertCircle, ArrowRight, BookOpen } from 'lucide-react';
import TargetSelector from '../components/TargetSelector';
import TrainingProgress from '../components/TrainingProgress';
import { trainingService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Training({ datasetState, trainingState, setTrainingState }) {
  const navigate = useNavigate();
  const { recordTrainingRun } = useAuth();
  const [selectedTarget, setSelectedTarget] = useState('');
  const [taskType, setTaskType] = useState('classification');
  const [testSize, setTestSize] = useState(0.2);
  const [isTraining, setIsTraining] = useState(false);
  const [error, setError] = useState(null);

  const handleStartTraining = async () => {
    if (!datasetState?.filename) {
      setError('Please upload a dataset first in Step 1 (Upload Data).');
      return;
    }

    if (!selectedTarget) {
      setError('Please pick a Target Column (the answer you want the AI to guess).');
      return;
    }

    setIsTraining(true);
    setError(null);

    try {
      const res = await trainingService.start({
        filename: datasetState.filename,
        target_column: selectedTarget,
        task_type: taskType,
        test_size: testSize
      });
      setTrainingState(res.results);
      // Save training run to this user's personal Firebase Firestore history
      await recordTrainingRun({
        filename: datasetState.filename,
        results: res.results,
      });
      navigate('/results');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'AutoML training failed');
    } finally {
      setIsTraining(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Step 2 of 4 &bull; AutoML Training
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <PlayCircle className="w-6 h-6 text-white" />
            <span>Choose What to Predict &amp; Train AI</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Pick the answer column (Target), choose if it is a group or a number, and let ModelForge test multiple AI models.
          </p>
        </div>

        <Link
          to="/guide"
          className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-950 hover:border-white text-xs text-neutral-300 hover:text-white transition self-start"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Guide: Classification vs Regression</span>
        </Link>
      </div>

      {!datasetState?.filename && (
        <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950 text-center space-y-3">
          <p className="text-xs sm:text-sm text-neutral-300">
            No spreadsheet uploaded yet. Please complete Step 1 or pick a dataset from your Sidebar history.
          </p>
          <Link
            to="/dataset"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
          >
            <span>Go to Step 1: Upload Data</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {datasetState?.filename && (
        <>
          <TargetSelector
            columns={datasetState.profiling?.columns || []}
            selectedTarget={selectedTarget}
            setSelectedTarget={setSelectedTarget}
            taskType={taskType}
            setTaskType={setTaskType}
            testSize={testSize}
            setTestSize={setTestSize}
            onStartTraining={handleStartTraining}
            isTraining={isTraining}
          />

          <TrainingProgress isTraining={isTraining} />
        </>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-neutral-950 border border-white text-white text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
