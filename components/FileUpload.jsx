'use client'

import { useState } from 'react';
import { Upload } from 'lucide-react';
import { parseCSV } from '@/utils/csvParser';

export default function FileUpload({ onDataLoaded }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  
  const handleFile = (file) => {
    if (!file) return;
    
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a CSV file');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = parseCSV(e.target.result);
        
        if (data.length === 0) {
          setError('CSV file is empty');
          return;
        }
        
        setError(null);
        onDataLoaded(data);
      } catch (err) {
        setError('Error parsing CSV file. Please check the format.');
        console.error('CSV Parse Error:', err);
      }
    };
    reader.onerror = () => {
      setError('Error reading file');
    };
    reader.readAsText(file);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };
  
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };
  
  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Supplier Comparison Tool
          </h1>
          <p className="text-gray-600">
            Upload your Bill of Materials CSV to analyze supplier quotes
          </p>
        </div>
        
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            dragActive 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Drop your CSV file here
          </h3>
          <p className="text-gray-500 mb-6">or</p>
          <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block">
            Browse Files
            <input
              type="file"
              accept=".csv"
              onChange={handleChange}
              className="hidden"
            />
          </label>
          <p className="text-sm text-gray-500 mt-4">
            Supports CSV files with supplier rate data
          </p>
        </div>
        
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
        
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2">Expected CSV Format:</h4>
          <code className="text-xs text-blue-800 block break-all">
            Item Code, Material, Quantity, Estimated Rate, Supplier 1 (Rate), 
            Supplier 2 (Rate), Supplier 3 (Rate), Supplier 4 (Rate), Supplier 5 (Rate)
          </code>
        </div>
      </div>
    </div>
  );
}
