import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Database, ArrowRight, RefreshCw, AlertCircle, BookOpen } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import DatasetStats from '../components/DatasetStats';
import DatasetPreview from '../components/DatasetPreview';
import { datasetService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dataset({ datasetState, setDatasetState }) {
  const navigate = useNavigate();
  const { recordDatasetUpload } = useAuth();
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
      // Save uploaded dataset to this user's personal Firebase Firestore history
      await recordDatasetUpload({
        filename: res.filename,
        profiling: res.profiling,
      });
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to upload dataset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Step 1 of 4 &bull; Dataset Studio
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <Database className="w-6 h-6 text-white" />
            <span>Upload &amp; Inspect Your Data</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Upload a spreadsheet (CSV or Excel). It is saved to your personal workspace and sidebar history automatically.
          </p>
        </div>

        <Link
          to="/guide"
          className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-950 hover:border-white text-xs text-neutral-300 hover:text-white transition self-start"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Explain Data Terms</span>
        </Link>
      </div>

      <FileUpload
        onUploadSuccess={handleFileUpload}
        loading={loading}
        setLoading={setLoading}
      />

      {loading && (
        <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-6 h-6 text-white animate-spin" />
          <span className="text-xs font-semibold text-neutral-200">
            Reading your table and saving to your personal database...
          </span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-neutral-950 border border-white text-white text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {datasetState?.profiling && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-neutral-800 bg-neutral-950">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Dataset Ready (Exploratory Profile)
              </div>
              <div className="text-sm font-mono font-bold text-white mt-0.5">
                {datasetState.filename}
              </div>
            </div>
            <button
              onClick={() => navigate('/training')}
              className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
            >
              <span>Next: Step 2 (Train AI)</span>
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
