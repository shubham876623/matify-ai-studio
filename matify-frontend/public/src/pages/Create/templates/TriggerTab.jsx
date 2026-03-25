import React, { useRef, useState, useEffect } from 'react';
import { UploadCloud, X, Plus } from 'lucide-react';
import PhotoGuidelines from './PhotoGuidelines';
import api from '../../../api/axiosWithRefresh';
import { toast } from 'react-toastify';

const TriggerTab = ({ onClose }) => {
  const fileInputRef = useRef(null);
  const [triggerWord, setTriggerWord] = useState('');
  const [selectedFile, setSelectedFile] = useState(null); // single zip file
  const [isDragging, setIsDragging] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file && file.name.endsWith('.zip')) {
      setSelectedFile(file);
    } else {
      toast.error('Please upload a valid .zip file');
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.name.endsWith('.zip')) {
      setSelectedFile(file);
    } else {
      toast.error('Please upload a valid .zip file');
    }
  };

  const handleAddMoreClick = () => {
    fileInputRef.current.click();
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  const handleCreate = async () => {
    if (!selectedFile) {
      toast.error('Please upload a .zip file containing 15–20 photos.');
      return;
    }
    if (!triggerWord.trim()) {
      toast.error('Please enter a trigger word.');
      return;
    }

    setLoading(true);

    try {
      // Step 1: Check credits
      const creditRes = await api.get('/api/credits/');
      const credits = creditRes.data.credits_remaining;

      if (credits < 300) {
        toast.error('Not enough credits. Please purchase more.');
        setLoading(false);
        return;
      }

      // Step 2: Build FormData
      const formData = new FormData();
      formData.append('zip_file', selectedFile);
      formData.append('trigger_word', triggerWord);

      // Step 3: Send training request
      const trainRes = await api.post('/api/train/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (trainRes.status === 200 || trainRes.status === 201) {
        // Step 4: Deduct credits
        await api.post('/api/dedctcredit/', { amount: 300 });

        toast.success('Training started successfully!');
        setTriggerWord('');
        setSelectedFile(null);
        onClose?.();
      } else {
        toast.error(trainRes.data.error || 'Training failed. Please try again.');
      }
    } catch (err) {
      console.error(err);
      toast.error('An error occurred while starting training.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#26272B] text-white p-4 shadow-2xl w-full w-4xl mx-auto rounded-sm">
      {/* Header */}
      <div className="flex justify-between items-center pb-4 mb-6 border-gray-bottom">
        <h3 className="text-xl sm:text-lg font-semibold text-primary">
          Create my AI Character
        </h3>
      </div>

      {/* Form Body */}
      <div className="px-4">
        <div>
          <div className="flex flex-row justify-between mb-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Upload a ZIP file (15–20 photos)*
            </label>
            <div>
              <button
                onClick={() => setShowGuidelines(true)}
                className="text-primary underline hover:text-pink-500"
              >
                Photo Guidelines
              </button>
            </div>
          </div>

          {/* Hidden file input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".zip"
          />

          {!selectedFile ? (
            <div
              onClick={handleAddMoreClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-10 sm:p-12 text-center cursor-pointer transition-colors ${
                isDragging
                  ? 'border-pink-500 bg-gray-800'
                  : 'border-gray-600 hover:border-pink-500'
              }`}
            >
              <div className="flex flex-col items-center justify-center text-gray-400">
                <UploadCloud size={32} className="mb-3 text-gray-500" />
                <p className="text-sm">
                  <span className="font-semibold">Drag & Drop file here</span> or click to browse
                </p>
                <p className="text-xs mt-2 text-gray-500">Only .zip files are allowed</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-gray-800 px-4 py-3 rounded-md">
              <div>
                <p className="text-sm font-medium">{selectedFile.name}</p>
                <p className="text-xs text-gray-400">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
              <button
                onClick={removeFile}
                className="bg-primary text-white rounded-full p-2 hover:bg-pink-600 transition"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Trigger Word Input */}
        <div>
          <label
            htmlFor="trigger-word"
            className="block text-sm font-medium text-gray-300 mb-2 mt-5"
          >
            Trigger Word*
          </label>
          <input
            id="trigger-word"
            type="text"
            value={triggerWord}
            onChange={(e) => setTriggerWord(e.target.value)}
            placeholder="Ex: your name"
            className="w-full md:w-1/2 bg-gray-800 border border-gray-600 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end items-center space-x-4 pt-8">
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-md mr-2"
        >
          Cancel
        </button>
        <button
          onClick={handleCreate}
          disabled={loading}
          className="bg-primary flex hover:bg-pink-700 text-white font-bold py-2 px-6 rounded-md transition-colors disabled:opacity-50"
        >
          {loading ? (
            <>
              <div className="animate-spin h-5 w-5 border-2 border-white/30 border-t-white mr-2 rounded-full" />
              Creating...
            </>
          ) : (
            <>
              <img
                src="_next/sidebar/Credits.png"
                alt="Credits"
                className="w-5 h-5 mr-1"
              />
              Create (300)
            </>
          )}
        </button>
      </div>

      {/* Photo Guidelines Modal */}
      {showGuidelines && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative bg-white w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 max-h-[90vh] overflow-y-auto rounded-md shadow-xl">
            <button
              onClick={() => setShowGuidelines(false)}
              className="absolute top-3 right-3 bg-primary hover:bg-red-500 text-white rounded-sm p-2 shadow"
            >
              <X size={20} />
            </button>
            <PhotoGuidelines />
          </div>
        </div>
      )}
    </div>
  );
};

export default TriggerTab;
