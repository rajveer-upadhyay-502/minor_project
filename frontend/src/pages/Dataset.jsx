import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import DatasetStats from '../components/DatasetStats';
import DatasetPreview from '../components/DatasetPreview';
import { datasetService } from '../services/api';

export default function Dataset({ datasetState, setDatasetState }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const res = await datasetService.upload(file);
      setDatasetState({
        filename: res.filename,
        filepath: res.filepath,
        profiling: res.profiling
      });
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to upload dataset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
          <Database className="w-6 h-6 text-indigo-400" />
          <span>Dataset Studio</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Upload and inspect your CSV or Excel dataset for automated exploratory profiling.
        </p>
      </div>

      <FileUpload
        onUploadSuccess={handleFileUpload}
        loading={loading}
        setLoading={setLoading}
      />

      {loading && (
        <div className="p-8 border border-slate-800 rounded-2xl bg-slate-900/40 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin" />
          <span className="text-xs font-semibold text-slate-300">
            Ingesting and analyzing dataset structure...
          </span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {datasetState?.profiling && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Dataset Statistics & Profile: <span className="text-indigo-300 font-mono">{datasetState.filename}</span>
            </h3>
            <button
              onClick={() => navigate('/training')}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-lg shadow-indigo-500/20"
            >
              <span>Proceed to Training</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <DatasetStats
            summary={datasetState.profiling.summary}
            columns={datasetState.profiling.columns}
          />

          <DatasetPreview data={datasetState.profiling.preview} />
        </div>
      )}
    </div>
  );
}
