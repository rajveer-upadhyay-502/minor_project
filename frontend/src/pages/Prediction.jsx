import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wand2, AlertCircle, BookOpen, ArrowRight } from 'lucide-react';
import PredictionForm from '../components/PredictionForm';
import { modelService } from '../services/api';

export default function Prediction({ trainingState, datasetState }) {
  const [availableModels, setAvailableModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(trainingState?.artifact_file || '');
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState(null);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        setLoading(true);
        setListError(null);
        const res = await modelService.list();
        setAvailableModels(res.models || []);
        if (!selectedModel && res.models?.length > 0) {
          setSelectedModel(res.models[0].filename);
        }
      } catch (err) {
        setListError(err.response?.data?.detail || err.message || 'Could not load saved models');
      } finally {
        setLoading(false);
      }
    };
    fetchModels();
  }, []);

  const selectedModelMeta = availableModels.find((m) => m.filename === selectedModel);

  const featureNames =
    selectedModelMeta?.raw_features?.length > 0
      ? selectedModelMeta.raw_features
      : trainingState?.features ||
        (datasetState?.profiling?.columns
          ? datasetState.profiling.columns
              .map((c) => c.name)
              .filter((name) => name !== (selectedModelMeta?.target_column || trainingState?.target_column))
          : []);

  const featureOptions =
    selectedModelMeta?.feature_options ||
    trainingState?.feature_options ||
    {};

  const activeTaskType = selectedModelMeta?.task_type || trainingState?.task_type || 'classification';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Step 4 of 4 &bull; Inference Playground
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <Wand2 className="w-6 h-6 text-white" />
            <span>Try Live Predictions</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Enter new details below and let your trained AI model guess the answer in real time.
          </p>
        </div>

        <Link
          to="/guide"
          className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-950 hover:border-white text-xs text-neutral-300 hover:text-white transition self-start"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>What Is Inference?</span>
        </Link>
      </div>

      {listError && (
        <div className="p-4 rounded-xl bg-neutral-950 border border-white text-white text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{listError}</span>
        </div>
      )}

      {availableModels.length > 0 && (
        <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-white">Choose Saved AI Brain (Model Artifact)</div>
            <div className="text-[11px] text-neutral-400">
              {selectedModelMeta?.target_column
                ? `Trained to predict "${selectedModelMeta.target_column}" (${activeTaskType})`
                : 'Select which saved model should answer your question.'}
            </div>
          </div>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-black border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-white max-w-full"
          >
            {availableModels.map((m) => (
              <option key={m.filename} value={m.filename}>
                {m.target_column ? `${m.target_column} (${m.task_type || 'model'}) — ` : ''}{m.filename}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedModel ? (
        <PredictionForm
          modelFilename={selectedModel}
          featureNames={featureNames}
          featureOptions={featureOptions}
          taskType={activeTaskType}
          targetColumn={selectedModelMeta?.target_column || trainingState?.target_column}
        />
      ) : (
        <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950 text-center space-y-4">
          <AlertCircle className="w-8 h-8 text-neutral-500 mx-auto" />
          <h3 className="text-sm font-bold text-white">No Trained Model Found Yet</h3>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            {loading
              ? 'Looking for saved AI models...'
              : 'Please finish Step 1 and Step 2 first so ModelForge can train and save a model for you.'}
          </p>
          {!loading && (
            <Link
              to="/training"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
            >
              <span>Go to Step 2: Train AI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
