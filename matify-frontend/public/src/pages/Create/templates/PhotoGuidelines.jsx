import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const PhotoGuidelines = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);

  const goodImageUrls = [
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgood-01.9a4855cf.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgood-02.084feed5.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgood-03.d29af9ea.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgood-04.9b1f191a.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgood-05.2b54eca3.webp&w=3840&q=75",
  ];

  const badImageUrls = [
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbad-01.029f831c.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbad-02.1e3724b4.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbad-03.e4bc5f66.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbad-04.a39d6ae0.webp&w=3840&q=75",
    "https://higgsfield.ai/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbad-05.8036871a.webp&w=3840&q=75",
  ];

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(prevFiles => [...prevFiles, ...files]);
  };

  const handleUploadClick = () => {
    document.getElementById('fileInput').click();
  };

  const removeFile = (index) => {
    setSelectedFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-gradient-to-br from-blue-50 to-pink-50 rounded-sm p-8 border border-gray-100 shadow-lg">

      {/* Hidden file input always present so handleUploadClick works */}
      <input
        id="fileInput"
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />

      {/* Show Good/Bad Examples only if no images selected */}
      {selectedFiles.length === 0 && (
        <>
          {/* Good Examples */}
          <section className="mb-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-green-500 rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md">
                <Check size={22} />
              </div>
              <div className="flex-1">
                <h6 className="text-green-600 font-bold text-lg uppercase mb-1">
                  Upload 20+ photos for best results
                </h6>
                <p className="text-gray-700">
                  Upload high-quality images of one person. Show different angles and keep the identity consistent.
                </p>
              </div>
            </div>
            <div className="images-grid">
              {goodImageUrls.map((url, i) => (
                <div key={i} className="mb-4 break-inside-avoid">
                  <img src={url} alt={`Good ${i}`} className="w-full shadow-sm hover:shadow-lg transition" loading="lazy" />
                </div>
              ))}
            </div>
          </section>

          {/* Bad Examples */}
          <section className="mb-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-pink-500 rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md">
                <X size={22} />
              </div>
              <div className="flex-1">
                <h6 className="text-pink-600 font-bold text-lg uppercase mb-1">
                  Avoid These Types of Photos
                </h6>
                <p className="text-gray-700">
                  No duplicates, group shots, pets, nudes, filters, or face-covering accessories.
                </p>
              </div>
            </div>
            <div className="images-grid">
              {badImageUrls.map((url, i) => (
                <div key={i} className="mb-4 break-inside-avoid">
                  <img src={url} alt={`Bad ${i}`} className="w-full shadow-sm hover:shadow-lg transition" loading="lazy" />
                </div>
              ))}
            </div>
          </section>

          {/* Upload Button */}
          {/* <div className="flex justify-center">
            <button
              onClick={handleUploadClick}
              className="px-6 py-3 flex items-center bg-primary hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition"
            >
              <img
                src="/_next/sidebar/Sparkles.png"
                alt="Sparkles"
                className="h-6 w-6 mr-2"
              />
              Generate
            </button>
          </div> */}
        </>
      )}

      {/* Selected Images */}
      {selectedFiles.length > 0 && (
        <div className="">
          <h3 className="text-center text-lg font-medium mb-6 text-primary">Selected Images</h3>
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-2 mb-8">
            {selectedFiles.map((file, i) => (
              <div key={i} className="mb-2 break-inside-avoid relative">
                <img src={URL.createObjectURL(file)} alt={file.name} className="w-full shadow" />
                <button
                  onClick={() => removeFile(i)}
                  className="absolute top-2 right-2 bg-primary hover:bg-red-600 text-white rounded-full p-1 shadow"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex sm:flex-row justify-center items-center gap-4">
            <button onClick={handleUploadClick} className="px-6 py-3 bg-white border-primary text-primary hover:bg-blue-700 text-white shadow-lg">
              Upload More
            </button>
            <button
              className="px-6 py-3 flex items-center bg-primary hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition"
            >
              <img
                src="/_next/sidebar/Sparkles.png"
                alt="Sparkles"
                className="h-6 w-6 mr-2"
              />
              Generate
            </button>

            <span className="text-gray-600 text-sm">{selectedFiles.length} image{selectedFiles.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGuidelines;
