import React, { useState, useEffect } from 'react';
import { Wand2, Database, AlertCircle } from 'lucide-react';
import PredictionForm from '../components/PredictionForm';
import { modelService } from '../services/api';

export default function Prediction({ trainingState, datasetState }) {
  const [availableModels, setAvailableModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(trainingState?.artifact_file || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        setLoading(true);
        const res = await modelService.list();
        setAvailableModels(res.models || []);
        if (!selectedModel && res.models?.length > 0) {
          setSelectedModel(res.models[0].filename);
        }
      } catch (err) {
        console.error('Failed to list saved models:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchModels();
  }, []);

  // Compute feature names to display in form
  // Prefer features from trainingState or from datasetState columns excluding target
  const featureNames = trainingState?.features || 
    (datasetState?.profiling?.columns
      ? datasetState.profiling.columns
          .map((c) => c.name)
          .filter((name) => name !== trainingState?.target_column)
      : []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
          <Wand2 className="w-6 h-6 text-indigo-400" />
          <span>Inference Playground</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Perform live predictions with your trained machine learning champion artifact.
        </p>
      </div>

      {availableModels.length > 0 && (
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-300 font-medium">Select Model Artifact for Inference:</div>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
          >
            {availableModels.map((m) => (
              <option key={m.filename} value={m.filename}>
                {m.filename} {m.task_type ? `(${m.task_type})` : ''}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedModel ? (
        <PredictionForm
          modelFilename={selectedModel}
          featureNames={featureNames}
          taskType={trainingState?.task_type || 'classification'}
        />
      ) : (
        <div className="p-8 border border-slate-800 rounded-2xl bg-slate-900/40 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-slate-600 mx-auto" />
          <h3 className="text-sm font-semibold text-slate-300">No Saved Model Artifact Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Please run an AutoML training pipeline to generate and persist a trained model artifact first.
          </p>
        </div>
      )}
    </div>
  );
}
