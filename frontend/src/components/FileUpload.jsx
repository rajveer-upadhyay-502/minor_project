import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function FileUpload({ onUploadSuccess }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (file) => {
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['csv', 'xlsx', 'xls'].includes(ext)) {
      setErrorMsg('Unsupported file type. Please choose a CSV, XLSX, or XLS spreadsheet.');
      return;
    }
    setErrorMsg(null);
    setSelectedFile(file);
    if (onUploadSuccess) {
      onUploadSuccess(file);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition ${
          dragActive
            ? 'border-white bg-neutral-900'
            : 'border-neutral-800 hover:border-white bg-neutral-950'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={handleChange}
        />

        <div className="w-14 h-14 rounded-2xl bg-black border border-neutral-700 flex items-center justify-center text-white mb-4">
          <UploadCloud className="w-7 h-7" />
        </div>

        <h3 className="text-base font-bold text-white mb-1">
          Click or drag &amp; drop your table here
        </h3>
        <p className="text-xs text-neutral-400 max-w-md mb-4 leading-relaxed">
          Works with any tabular spreadsheet (<strong className="text-neutral-200">CSV</strong> or <strong className="text-neutral-200">Excel</strong>) that has column headers and at least 2 columns.
        </p>

        <div className="flex items-center space-x-2 text-[11px] text-neutral-300 font-mono">
          <span className="px-2.5 py-0.5 rounded border border-neutral-800 bg-black">.CSV</span>
          <span className="px-2.5 py-0.5 rounded border border-neutral-800 bg-black">.XLSX</span>
          <span className="px-2.5 py-0.5 rounded border border-neutral-800 bg-black">Max 50MB</span>
        </div>

        {selectedFile && (
          <div className="mt-5 flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold">
            <FileText className="w-4 h-4" />
            <span>{selectedFile.name}</span>
            <CheckCircle2 className="w-3.5 h-3.5 ml-1" />
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="mt-3 flex items-center space-x-2 text-white text-xs px-3 py-2 rounded-lg border border-white bg-neutral-950">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
