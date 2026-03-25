import React, { useState, useRef, useEffect } from "react";
import { Upload, Trash2, Sparkles, Brush, RotateCcw, ZoomIn, ZoomOut, Eraser, Move, Download, Undo, Redo, Eye, EyeOff, Share2, Image as ImageIcon } from "lucide-react";

const Inpainting = () => {
  // Image & Result State
  const [image, setImage] = useState(null);
  const [referenceImage, setReferenceImage] = useState(null);
  const [result, setResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showUploadInput, setShowUploadInput] = useState(false);

  // Tool & Canvas State
  const [brushSize, setBrushSize] = useState(40);
  const [isDrawing, setIsDrawing] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [tool, setTool] = useState('brush'); // 'brush', 'eraser', 'move'
  const [showMask, setShowMask] = useState(true);
  const [opacity, setOpacity] = useState(0.7);
  const [isHoveringResult, setIsHoveringResult] = useState(false);

  // History for undo/redo
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Pan state for move tool
  const [isPanning, setIsPanning] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });

  // DOM Refs
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const imageContainerRef = useRef(null);
  const fileInputRef = useRef(null);
  const referenceInputRef = useRef(null);

  // Resize canvas to match the image's displayed size
  const resizeCanvas = () => {
    if (imageRef.current && canvasRef.current) {
      const { clientWidth, clientHeight } = imageRef.current;
      canvasRef.current.width = clientWidth;
      canvasRef.current.height = clientHeight;
    }
  };

  // Set up resize listener
  useEffect(() => {
    window.addEventListener('resize', resizeCanvas);
    if (image) {
      setTimeout(resizeCanvas, 0);
    }
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [image]);

  // Save canvas state to history
  const saveToHistory = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const imageData = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(imageData);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  // Undo function
  const undo = () => {
    if (historyIndex > 0) {
      const ctx = canvasRef.current.getContext('2d');
      const imageData = history[historyIndex - 1];
      ctx.putImageData(imageData, 0, 0);
      setHistoryIndex(historyIndex - 1);
    }
  };

  // Redo function
  const redo = () => {
    if (historyIndex < history.length - 1) {
      const ctx = canvasRef.current.getContext('2d');
      const imageData = history[historyIndex + 1];
      ctx.putImageData(imageData, 0, 0);
      setHistoryIndex(historyIndex + 1);
    }
  };

  // Get mouse position relative to the canvas
  const getMousePos = (e) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / zoom,
      y: (e.clientY - rect.top) / zoom,
    };
  };

  // Mouse event handlers
  const onMouseDown = (e) => {
    e.preventDefault();
    const pos = getMousePos(e);

    if (tool === 'move') {
      setIsPanning(true);
      setStartPan({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    } else {
      setIsDrawing(true);
      const ctx = canvasRef.current.getContext('2d');
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      draw(pos.x, pos.y);
    }
  };

  const onMouseMove = (e) => {
    e.preventDefault();

    if (tool === 'move' && isPanning) {
      setPanOffset({
        x: e.clientX - startPan.x,
        y: e.clientY - startPan.y
      });
    } else if (isDrawing) {
      const pos = getMousePos(e);
      draw(pos.x, pos.y);
    }
  };

  const onMouseUp = () => {
    if (tool === 'move') {
      setIsPanning(false);
    } else if (isDrawing) {
      canvasRef.current.getContext('2d').closePath();
      setIsDrawing(false);
      saveToHistory();
    }
  };

  // Drawing function
  const draw = (x, y) => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineWidth = brushSize / zoom;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'brush') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = `rgba(255, 20, 147, ${opacity})`;
    } else if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        setResult(null);
        setZoom(1);
        setPanOffset({ x: 0, y: 0 });
        clearMask();
        setHistory([]);
        setHistoryIndex(-1);
        setShowUploadInput(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReferenceUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setReferenceImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveObject = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setResult(image); // Placeholder for actual AI processing
      setIsProcessing(false);
    }, 2000);
  };

  const clearMask = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      setHistory([]);
      setHistoryIndex(-1);
    }
  };

  const deleteImage = () => {
    setImage(null);
    setResult(null);
    setReferenceImage(null);
    setShowUploadInput(true);
  };

  const deleteReferenceImage = () => {
    setReferenceImage(null);
  };

  const downloadResult = () => {
    if (result) {
      const link = document.createElement('a');
      link.href = result;
      link.download = 'processed_image.png';
      link.click();
    }
  };

  const shareResult = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out my processed image',
        text: 'I used AI to remove objects from this image',
        url: result,
      }).catch(console.error);
    } else {
      alert('Web Share API not supported in your browser');
    }
  };

  const getCursorStyle = () => {
    if (tool === 'move') return 'grab';
    if (tool === 'move' && isPanning) return 'grabbing';

    const size = Math.max(8, Math.min(brushSize / zoom, 64));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1}" fill="none" stroke="#ff1493" stroke-width="2" opacity="0.8"/></svg>`;
    const encodedSvg = encodeURIComponent(svg);
    return `url('data:image/svg+xml;utf8,${encodedSvg}') ${size / 2} ${size / 2}, crosshair`;
  };

  // Initial Upload Screen
  if (!image && !showUploadInput) {
    return (
      <div className="w-full bg-black text-pink-500 flex flex-col items-center justify-center p-4">
        <div className="text-center p-8 md:p-12 border-2 border-primary rounded-sm backdrop-blur-lg bg-pink-500/5 max-w-md w-full">
          <div className="mb-8">
             <img src="_next/sidebar/Sparkles.png" alt="sparkles-img" className="w-13 h-13  text-pink-500 mx-auto mb-4" />
            <h3 className="text-lg md:text-xl font-bold mb-3 text-primary">
              AI Inpainting
            </h3>
            <p className="text-sm text-pink-300 mb-6">
              Upload an image and remove unwanted objects with precision
            </p>
          </div>
          <label htmlFor="file-upload" className="group bg-primary hover:bg-pink-600 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-sm cursor-pointer transition-all duration-300 inline-flex items-center gap-3 shadow-xl hover:scale-105">
            <Upload size={20} className="group-hover:rotate-12 transition-transform duration-300" />
            Choose Image
          </label>
          <input id="file-upload" type="file" className="hidden" onChange={handleUpload} accept="image/*" ref={fileInputRef} />
          <div className="mt-6 text-xs text-pink-400">
            <p>Supports JPG, PNG, GIF • Max 10MB</p>
          </div>
        </div>
      </div>
    );
  }

  // Show upload input when delete button is clicked
  if (showUploadInput) {
    return (
      <div className="w-full bg-black text-pink-500 flex flex-col items-center justify-center p-4">
        <div className="text-center p-8 md:p-12 border-2 border-pink-500/30 rounded-3xl backdrop-blur-lg bg-pink-500/5 max-w-md w-full">
          <div className="mb-8">
            <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-pink-500 mx-auto mb-4" />
            <h3 className="text-lg md:text-xl font-bold mb-3 text-pink-500">
              Upload New Image
            </h3>
            <p className="text-sm text-pink-300 mb-6">Select a new image to edit</p>
          </div>
          <label htmlFor="file-upload" className="group bg-pink-500 hover:bg-pink-600 text-black font-bold py-3 md:py-4 px-6 md:px-8 rounded-sm cursor-pointer transition-all duration-300 inline-flex items-center gap-3 shadow-xl hover:scale-105">
            <Upload size={20} className="group-hover:rotate-12 transition-transform duration-300" />
            Choose Image
          </label>
          <input id="file-upload" type="file" className="hidden" onChange={handleUpload} accept="image/*" ref={fileInputRef} />
          <div className="mt-4">
            <button
              onClick={() => setShowUploadInput(false)}
              className="text-sm text-pink-400 hover:text-pink-300 transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Editor View
  return (
    <div className="w-full bg-black text-pink-500 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 px-6">

        {/* Column 1: Editor Panel */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="w-full flex justify-between items-center my-3">
            <h6 className="text-lg font-bold text-pink-400">Editor</h6>
            <button
              onClick={deleteImage}
              className="p-2 rounded-sm bg-black hover:bg-pink-500/10 transition-all duration-200"
              title="Delete Image"
            >
              <Trash2 size={16} className="text-pink-400" />
            </button>
          </div>
          
          {/* Main Editor Image */}
          <div
            className="relative select-none w-full flex items-center justify-center bg-black overflow-hidden"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            style={{ height: '350px', cursor: getCursorStyle() }}
          >
            <div
              ref={imageContainerRef}
              style={{
                transform: `scale(${zoom}) translate(${panOffset.x / zoom}px, ${panOffset.y / zoom}px)`,
                transformOrigin: 'center'
              }}
              className="transition-transform duration-200 w-full h-full"
            >
              <img
                ref={imageRef}
                src={image}
                alt="uploaded"
                className="w-full h-full object-contain select-none pointer-events-none"
                onLoad={resizeCanvas}
                draggable={false}
              />
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full"
                style={{
                  opacity: showMask ? 1 : 0,
                  pointerEvents: tool === 'move' ? 'none' : 'auto'
                }}
              />
            </div>
          </div>

          {/* Reference Image Section */}
          <div className="w-full mt-4">
            <div className="w-full flex justify-between items-center mb-3">
              <h6 className="text-sm font-semibold text-pink-400">Reference Image (Optional)</h6>
              {referenceImage && (
                <button
                  onClick={deleteReferenceImage}
                  className="p-1 rounded-sm bg-black hover:bg-pink-500/10 transition-all duration-200"
                  title="Delete Reference Image"
                >
                  <Trash2 size={14} className="text-pink-400" />
                </button>
              )}
            </div>
            
            {referenceImage ? (
              <div className="relative w-full bg-black overflow-hidden rounded-sm border border-pink-500/30" style={{ height: '120px' }}>
                <img
                  src={referenceImage}
                  alt="Reference"
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div 
                className="w-full bg-black border-2 border-dashed border-pink-500/30 rounded-sm flex flex-col items-center justify-center cursor-pointer hover:border-pink-500/50 transition-all duration-200"
                style={{ height: '120px' }}
                onClick={() => referenceInputRef.current?.click()}
              >
                <ImageIcon size={24} className="text-pink-400/60 mb-2" />
                <p className="text-xs text-pink-400/60 text-center px-2">
                  Add reference image for better results
                </p>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleReferenceUpload}
                  accept="image/*"
                  ref={referenceInputRef}
                />
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Output Panel */}
        <div className="w-full lg:w-1/2 flex flex-col mt-2">
          <div className="w-full flex justify-between items-center my-3">
            <h6 className="text-lg font-bold text-pink-400">Result</h6>
          </div>
          <div
            className="relative w-full bg-black flex justify-center items-center overflow-hidden"
            onMouseEnter={() => setIsHoveringResult(true)}
            onMouseLeave={() => setIsHoveringResult(false)}
            style={{ height: '350px' }}
          >
            {result ? (
              <>
                <img
                  src={result}
                  alt="Processed result"
                  className="w-full h-full object-contain border-0"
                  style={{ borderRadius: "0px !important" }}
                />
                {isHoveringResult && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/90 p-2 rounded-sm border border-pink-500/30">
                    <button
                      onClick={downloadResult}
                      className="p-2 rounded-sm bg-black border border-pink-500/30 hover:bg-pink-500/10 transition-all duration-200"
                      title="Download"
                    >
                      <Download size={16} className="text-pink-400" />
                    </button>
                    <button
                      onClick={shareResult}
                      className="p-2 rounded-sm bg-black border border-pink-500/30 hover:bg-pink-500/10 transition-all duration-200"
                      title="Share"
                    >
                      <Share2 size={16} className="text-pink-400" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center text-pink-400/50">
                <Sparkles size={48} className="mx-auto mb-4" />
                <p>Result will appear here</p>
              </div>
            )}
          </div>

          {result && (
            <div className="w-full flex justify-end mt-2 gap-2">
              <button className="p-2 bg-black border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 transition-all duration-200">
                save
              </button>
              <button className="p-2 bg-black border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 transition-all duration-200">
                delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <footer className="w-full p-4">
        <div className="bg-black border border-white/30 p-3 max-w-6xl mx-auto overflow-x-auto">
          <div className="flex items-center justify-center gap-2 md:gap-4 min-w-max">

            {/* Tools */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setTool('brush')}
                className={`p-2 rounded-sm transition-all duration-200 ${tool === 'brush'
                  ? 'bg-pink-500 text-white'
                  : 'bg-black border border-white/30 text-white hover:bg-white/10'
                  }`}
                title="Brush Tool"
              >
                <Brush size={16} />
              </button>
              <button
                onClick={() => setTool('eraser')}
                className={`p-2 rounded-sm transition-all duration-200 ${tool === 'eraser'
                  ? 'bg-pink-500 text-white'
                  : 'bg-black border border-white/30 text-white hover:bg-white/10'
                  }`}
                title="Eraser Tool"
              >
                <Eraser size={16} />
              </button>
              <button
                onClick={() => setTool('move')}
                className={`p-2 rounded-sm transition-all duration-200 ${tool === 'move'
                  ? 'bg-pink-500 text-white'
                  : 'bg-black border border-white/30 text-white hover:bg-white/10'
                  }`}
                title="Move Tool"
              >
                <Move size={16} />
              </button>
            </div>

            <div className="w-px h-8 bg-white/30"></div>

            {/* Brush Size */}
            <div className="flex items-center gap-2">
              <Brush size={14} className="text-white" />
              <input
                type="range"
                min="5"
                max="150"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-16 md:w-20 h-1 bg-white/20 rounded-sm appearance cursor-pointer accent-white"
              />
              <span className="text-xs font-mono bg-black border border-white/30 px-2 py-1 rounded-sm min-w-[2rem] text-center text-white">
                {brushSize}
              </span>
            </div>

            <div className="w-px h-8 bg-white/30 hidden md:block"></div>

            {/* Zoom */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setZoom((z) => Math.max(z - 0.2, 0.3))}
                className="p-2 rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
                title="Zoom Out"
              >
                <ZoomOut size={14} />
              </button>
              <button
                onClick={() => setZoom(1)}
                className="px-2 py-1 text-xs font-bold rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 min-w-[3rem] transition-all duration-200"
                title="Reset Zoom"
              >
                {(zoom * 100).toFixed(0)}%
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(z + 0.2, 5))}
                className="p-2 rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
                title="Zoom In"
              >
                <ZoomIn size={14} />
              </button>
            </div>

            <div className="w-px h-8 bg-white/30 hidden md:block"></div>

            {/* History */}
            <div className="flex items-center gap-1">
              <button
                onClick={undo}
                disabled={historyIndex <= 0}
                className="p-2 rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                title="Undo"
              >
                <Undo size={14} />
              </button>
              <button
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
                className="p-2 rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                title="Redo"
              >
                <Redo size={14} />
              </button>
            </div>

            <div className="w-px h-8 bg-white/30 hidden md:block"></div>

            {/* Mask Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowMask(!showMask)}
                className="p-2 rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
                title="Toggle Mask"
              >
                {showMask ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
              <button
                onClick={clearMask}
                className="p-2 rounded-sm bg-black border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
                title="Clear Mask"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <div className="w-px h-8 bg-white/30"></div>

            <button className="bg-black borer-pink-primary hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-sm flex items-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm">
              Templates
            </button>
            <div className="w-px h-8 bg-white/30"></div>
            {/* Process Button */}
            <button
              onClick={handleRemoveObject}
              disabled={isProcessing}
              className="bg-primary hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-sm flex items-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Inpainting
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Inpainting;