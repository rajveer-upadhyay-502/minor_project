import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PlayCircle, AlertCircle, ArrowRight } from 'lucide-react';
import TargetSelector from '../components/TargetSelector';
import TrainingProgress from '../components/TrainingProgress';
import { trainingService } from '../services/api';

export default function Training({ datasetState, trainingState, setTrainingState }) {
  const navigate = useNavigate();
  const [selectedTarget, setSelectedTarget] = useState('');
  const [taskType, setTaskType] = useState('classification');
  const [testSize, setTestSize] = useState(0.2);
  const [isTraining, setIsTraining] = useState(false);
  const [error, setError] = useState(null);

  const handleStartTraining = async () => {
    if (!datasetState?.filename) {
      setError('Please upload a dataset first in the Dataset Studio.');
      return;
    }

    if (!selectedTarget) {
      setError('Please select a target column to predict.');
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
      navigate('/results');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'AutoML training failed');
    } finally {
      setIsTraining(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
          <PlayCircle className="w-6 h-6 text-indigo-400" />
          <span>AutoML Training Configuration</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Configure model parameters, select target prediction columns, and execute the automated benchmark pipeline.
        </p>
      </div>

      {!datasetState?.filename && (
        <div className="p-6 border border-slate-800 rounded-2xl bg-slate-900/40 text-center space-y-3">
          <p className="text-xs text-slate-400">
            No dataset loaded yet. Please upload a dataset first to begin training.
          </p>
          <Link
            to="/dataset"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
          >
            <span>Go to Dataset Studio</span>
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
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
