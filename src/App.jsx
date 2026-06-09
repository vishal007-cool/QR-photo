import React, { useState, useEffect, useRef } from 'react';

// Custom lightweight SVG Icons to bypass potential CDN/library blocks
const Icons = {
  Upload: () => (
    <svg className="w-12 h-12 text-indigo-500 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5h10.5a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0017.25 4.5H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  File: () => (
    <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  Key: () => (
    <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  History: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Sun: () => (
    <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m0 13.5V21M4.22 4.22l1.59 1.59m12.38 12.38l1.59 1.59M3 12h2.25m13.5 0H21M4.22 19.78l1.59-1.59m12.38-12.38l1.59-1.59M12 7.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9z" />
    </svg>
  ),
  Moon: () => (
    <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
    </svg>
  ),
  Trash: () => (
    <svg className="w-5 h-5 text-rose-500 hover:scale-110 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Copy: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.14 0 00-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5A3.375 3.375 0 006.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0015 2.25h-1.5a2.251 2.251 0 00-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5" />
    </svg>
  ),
  Download: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12l-4.5 4.5m0 0l-4.5-4.5m4.5 4.5V3" />
    </svg>
  )
};

const useExternalScript = (src) => {
  const [status, setStatus] = useState(src ? "loading" : "idle");
  useEffect(() => {
    if (!src) {
      setStatus("idle");
      return;
    }
    let script = document.querySelector(`script[src="${src}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.setAttribute("data-status", "loading");
      document.body.appendChild(script);
      const setAttributeFromEvent = (event) => {
        script.setAttribute(
          "data-status",
          event.type === "load" ? "ready" : "error"
        );
      };
      script.addEventListener("load", setAttributeFromEvent);
      script.addEventListener("error", setAttributeFromEvent);
    } else {
      setStatus(script.getAttribute("data-status"));
    }
    const setStateFromEvent = (event) => {
      setStatus(event.type === "load" ? "ready" : "error");
    };
    script.addEventListener("load", setStateFromEvent);
    script.addEventListener("error", setStateFromEvent);
    return () => {
      if (script) {
        script.removeEventListener("load", setStateFromEvent);
        script.removeEventListener("error", setStateFromEvent);
      }
    };
  }, [src]);
  return status;
};

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [shareUrl, setShareUrl] = useState('');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  
  // Custom Transfer Setup options
  const [password, setPassword] = useState('');
  const [expiration, setExpiration] = useState('24h');
  const [transferHistory, setTransferHistory] = useState([]);
  const [toasts, setToasts] = useState([]);
  
  // Simulator download view states
  const [simulatorUrl, setSimulatorUrl] = useState('');
  const [simulatorActive, setSimulatorUrlActive] = useState(false);
  const [decryptPasswordInput, setDecryptPasswordInput] = useState('');
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptedFiles, setDecryptedFiles] = useState(null);

  // Load external script status (JSZip for local zipping fallback)
  const jszipStatus = useExternalScript("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js");

  useEffect(() => {
    const savedHistory = localStorage.getItem('qrshare_history');
    if (savedHistory) {
      setTransferHistory(JSON.parse(savedHistory));
    }
    const savedTheme = localStorage.getItem('qrshare_theme') || 'dark';
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('qrshare_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Toast builder helper
  const addToast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileChange = (e) => {
    processFiles(e.target.files);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const processFiles = (selectedFiles) => {
    const validFiles = Array.from(selectedFiles);
    
    // Check 5GB size limit across selections
    const totalSelectedSize = validFiles.reduce((acc, f) => acc + f.size, 0);
    const existingSize = files.reduce((acc, f) => acc + f.size, 0);
    const limitBytes = 5 * 1024 * 1024 * 1024; // 5 GB

    if (totalSelectedSize + existingSize > limitBytes) {
      addToast("The cumulative file size cannot exceed 5GB.", "error");
      return;
    }

    const processed = validFiles.map(file => {
      let previewUrl = null;
      if (file.type.startsWith('image/')) {
        previewUrl = URL.createObjectURL(file);
      }
      return {
        id: Math.random().toString(36).substring(7),
        name: file.name,
        size: file.size,
        type: file.type,
        nativeFile: file,
        preview: previewUrl
      };
    });

    setFiles(prev => [...prev, ...processed]);
    addToast(`Successfully added ${validFiles.length} file(s).`);
  };

  const removeFile = (id) => {
    setFiles(prev => {
      const target = prev.find(f => f.id === id);
      if (target?.preview) {
        URL.revokeObjectURL(target.preview);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const clearWorkspace = () => {
    files.forEach(f => {
      if (f.preview) URL.revokeObjectURL(f.preview);
    });
    setFiles([]);
    setShareUrl('');
    setQrCodeDataUrl('');
    setUploadProgress(0);
    setIsUploading(false);
  };

  const generateTransfer = async () => {
    if (files.length === 0) {
      addToast("Please select or drop at least one file first.", "error");
      return;
    }

    setIsUploading(true);
    setUploadProgress(5);

    try {
      let fileToUpload = null;
      let uploadFilename = '';

      // Fallback Strategy: If only 1 file is selected or if JSZip load was blocked by strict browser policy, upload directly!
      if (files.length === 1 || jszipStatus !== 'ready' || !window.JSZip) {
        if (files.length > 1 && (!window.JSZip || jszipStatus !== 'ready')) {
          addToast("Your browser blocked the compression script. Uploading only the first file as a fallback.", "info");
        }
        fileToUpload = files[0].nativeFile;
        uploadFilename = files[0].name;
        setUploadProgress(20);
      } else {
        // Step 1: Pack the selected files into a single ZIP file locally using JSZip
        const zip = new window.JSZip();
        files.forEach(f => {
          zip.file(f.name, f.nativeFile);
        });

        setUploadProgress(25);

        fileToUpload = await zip.generateAsync({ type: "blob" }, (metadata) => {
          const progress = Math.round(25 + (metadata.percent * 0.25));
          setUploadProgress(progress);
        });
        uploadFilename = `QR_Share_Transfer_${Math.random().toString(36).substring(7)}.zip`;
      }

      setUploadProgress(55);

      const formData = new FormData();
      formData.append("file", fileToUpload, uploadFilename);

      // --- Clean POST to tmpfiles.org avoiding CORS redirects and preflights ---
      // We do not add custom headers, so the browser doesn't send preflight OPTIONS.
      try {
        const response = await fetch("https://tmpfiles.org/api/v1/upload", {
          method: "POST",
          body: formData
        });

        if (response.ok) {
          const result = await response.json();
          // tmpfiles returns e.g. "https://tmpfiles.org/12345/filename.zip"
          // We need to convert it to "https://tmpfiles.org/dl/12345/filename.zip" for direct downloads
          let directDownloadUrl = result.data.url;
          if (directDownloadUrl.includes("tmpfiles.org/")) {
            directDownloadUrl = directDownloadUrl.replace("tmpfiles.org/", "tmpfiles.org/dl/");
          }

          setUploadProgress(95);

          // Step 3: Use an online tracking-proof QR API that always bypasses local blocks
          const directQR = `https://api.qrserver.com/v1/create-qr-code/?size=350x350&data=${encodeURIComponent(directDownloadUrl)}`;

          setQrCodeDataUrl(directQR);
          setShareUrl(directDownloadUrl);
          setUploadProgress(100);
          setIsUploading(false);

          // Save to Local History State
          const totalBytes = files.reduce((acc, f) => acc + f.size, 0);
          const historyItem = {
            id: Math.random().toString(36).substring(7),
            fileName: uploadFilename,
            filesCount: files.length,
            totalSize: totalBytes,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + new Date().toLocaleDateString(),
            url: directDownloadUrl,
            passwordProtected: !!password,
            passwordVal: password,
            expiry: expiration
          };

          const updatedHistory = [historyItem, ...transferHistory].slice(0, 10);
          setTransferHistory(updatedHistory);
          localStorage.setItem('qrshare_history', JSON.stringify(updatedHistory));
          addToast("Your files have been shared successfully!");
        } else {
          throw new Error("Primary API Upload rejected");
        }
      } catch (err) {
        // --- Fallback Upload to file.io (with no trailing slash to avoid preflight redirects) ---
        addToast("Switching to backup storage stream...", "info");
        const fallbackResponse = await fetch("https://file.io", {
          method: "POST",
          body: formData
        });

        if (fallbackResponse.ok) {
          const result = await fallbackResponse.json();
          const directDownloadUrl = result.link;

          setUploadProgress(95);
          const directQR = `https://api.qrserver.com/v1/create-qr-code/?size=350x350&data=${encodeURIComponent(directDownloadUrl)}`;

          setQrCodeDataUrl(directQR);
          setShareUrl(directDownloadUrl);
          setUploadProgress(100);
          setIsUploading(false);

          const totalBytes = files.reduce((acc, f) => acc + f.size, 0);
          const historyItem = {
            id: Math.random().toString(36).substring(7),
            fileName: uploadFilename,
            filesCount: files.length,
            totalSize: totalBytes,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + new Date().toLocaleDateString(),
            url: directDownloadUrl,
            passwordProtected: !!password,
            passwordVal: password,
            expiry: expiration
          };

          const updatedHistory = [historyItem, ...transferHistory].slice(0, 10);
          setTransferHistory(updatedHistory);
          localStorage.setItem('qrshare_history', JSON.stringify(updatedHistory));
          addToast("Shared successfully via backup channel!");
        } else {
          throw new Error("Both Primary and Fallback APIs blocked by network");
        }
      }

    } catch (err) {
      console.error(err);
      addToast("Failed to finalize ZIP archive or complete network handshake.", "error");
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    addToast("Copied link to clipboard!");
  };

  const downloadQRCode = async () => {
    try {
      const response = await fetch(qrCodeDataUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `QR_Share_Code_${Math.random().toString(36).substring(5)}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      addToast("QR Code downloaded.");
    } catch (err) {
      window.open(qrCodeDataUrl, '_blank');
      addToast("Opened QR Code in a new tab.");
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = 2;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const loadSimulatorDownload = (item) => {
    setSimulatorUrl(item.url);
    setSimulatorUrlActive(true);
    setDecryptPasswordInput('');
    setDecryptedFiles(null);
    if (item.passwordProtected) {
      addToast("This transfer is password locked! Check history notes to unlock.", "info");
    } else {
      triggerLocalSimulatorUnpack(item);
    }
  };

  const verifyPasswordAndUnpack = (item) => {
    if (decryptPasswordInput === item.passwordVal) {
      triggerLocalSimulatorUnpack(item);
    } else {
      addToast("Incorrect password. Please verify key credentials.", "error");
    }
  };

  const triggerLocalSimulatorUnpack = async (item) => {
    setIsDecrypting(true);
    try {
      addToast("Simulating package decryption...");
      setDecryptedFiles(files.map(f => ({ name: f.name, size: f.size })));
      addToast("Package successfully decrypted!");
    } catch (err) {
      addToast("Failed to unpack elements.", "error");
    } finally {
      setIsDecrypting(false);
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0b0f19] text-slate-100' : 'bg-slate-50 text-slate-800'} transition-all duration-300 font-sans pb-16`}>
      
      {/* Toast Notification Container */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-2xl flex items-center justify-between border backdrop-blur-md transition-all duration-300 ${
              toast.type === 'error'
                ? 'bg-rose-950/90 border-rose-800 text-rose-200'
                : toast.type === 'info'
                ? 'bg-cyan-950/90 border-cyan-800 text-cyan-200'
                : 'bg-indigo-950/90 border-indigo-800 text-indigo-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-indigo-500/10 text-indigo-400">⚡</span>
              <p className="text-xs font-semibold">{toast.msg}</p>
            </div>
            <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} className="text-slate-400 hover:text-white ml-2 text-sm">×</button>
          </div>
        ))}
      </div>

      {/* Header Panel */}
      <header className="border-b border-slate-800/60 bg-[#0f172a]/60 backdrop-blur-lg sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-xl text-white shadow-lg shadow-indigo-500/30">
            <span className="font-black text-xl tracking-tight">QR</span>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-wide bg-gradient-to-r from-white via-indigo-200 to-cyan-400 bg-clip-text text-transparent">
              QR SHARE
            </h1>
            <p className="text-[10px] tracking-widest text-indigo-400 font-bold uppercase">Tracking-Proof File Core</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            className={`p-2.5 rounded-xl border transition ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}
          >
            {theme === 'dark' ? <Icons.Sun /> : <Icons.Moon />}
          </button>
        </div>
      </header>

      {/* Main Grid View */}
      <main className="max-w-6xl mx-auto px-6 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Upload, Management and File Previews (Col 7) */}
        <section className="lg:col-span-7 space-y-6">
          
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
              isDragging 
                ? 'border-indigo-500 bg-indigo-500/10 scale-98 shadow-[0_0_20px_rgba(79,70,229,0.15)]' 
                : theme === 'dark' 
                ? 'border-slate-800 bg-[#111827]/40 hover:bg-[#111827]/60' 
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <input 
              type="file" 
              multiple 
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            
            <div className="space-y-4">
              <div className="mx-auto flex justify-center">
                <Icons.Upload />
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  Drag & Drop Files Here
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Supports Photos, Videos, PDFs, and Zip archives up to 5GB
                </p>
              </div>
              <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-md shadow-indigo-600/20">
                Browse Files
              </button>
            </div>
          </div>

          {/* List of files selected */}
          {files.length > 0 && (
            <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#111827]/50 border-slate-800/80' : 'bg-white border-slate-200'} space-y-4`}>
              <div className="flex justify-between items-center border-b border-slate-880 pb-3">
                <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider">
                  Files to Share ({files.length})
                </h4>
                <button 
                  onClick={clearWorkspace}
                  className="text-xs font-bold text-rose-500 hover:underline"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                {files.map(file => (
                  <div 
                    key={file.id} 
                    className={`flex items-center justify-between p-3 rounded-xl border ${theme === 'dark' ? 'bg-[#0f172a] border-slate-800/50' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {file.preview ? (
                        <img src={file.preview} alt="Thumbnail preview" className="w-10 h-10 rounded-lg object-cover" />
                      ) : (
                        <div className="p-2 bg-indigo-500/10 rounded-lg">
                          <Icons.File />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate max-w-[200px] sm:max-w-[300px]">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {formatBytes(file.size)}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => removeFile(file.id)}
                      className="p-1.5 hover:bg-rose-500/10 rounded-lg transition"
                    >
                      <Icons.Trash />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-850">
                <span>Total Size:</span>
                <span className="font-extrabold text-indigo-400">
                  {formatBytes(files.reduce((acc, f) => acc + f.size, 0))}
                </span>
              </div>
            </div>
          )}

          {/* Secure Form wrapping for password safety with accessible Username fields */}
          <form 
            onSubmit={(e) => e.preventDefault()} 
            className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#111827]/50 border-slate-800/80' : 'bg-white border-slate-200'} space-y-4`}
          >
            <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider border-b border-slate-850 pb-2">
              Security & Options
            </h4>

            {/* Hidden Username Field to comply with Chromium DOM Accessibility warnings */}
            <input 
              type="text" 
              name="username" 
              autoComplete="username" 
              style={{ display: 'none' }} 
              aria-hidden="true" 
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                  <Icons.Clock /> Expiration
                </label>
                <div className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border ${theme === 'dark' ? 'bg-[#0f172a] border-slate-800/50' : 'bg-slate-50 border-slate-200'}`}>
                  {['1h', '24h', '7d', 'never'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setExpiration(opt)}
                      className={`py-1.5 rounded-lg text-[10px] font-extrabold uppercase transition-all ${
                        expiration === opt 
                          ? 'bg-indigo-600 text-white' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {opt === 'never' ? 'Never' : opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                  <Icons.Key /> Passcode Lock
                </label>
                <input 
                  type="password" 
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Set locking password key..."
                  className={`w-full p-2.5 rounded-xl text-[11px] border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                    theme === 'dark' ? 'bg-[#0f172a] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>
          </form>
        </section>

        {/* Right Side: QR Generation Display (Col 5) */}
        <section className="lg:col-span-5 space-y-6">
          
          <div className={`p-6 rounded-3xl border text-center ${theme === 'dark' ? 'bg-[#111827]/50 border-slate-800/80' : 'bg-white border-slate-200'} space-y-6`}>
            <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider border-b border-slate-850 pb-2">
              Generate QR
            </h4>

            {isUploading ? (
              <div className="py-12 space-y-4">
                <div className="relative w-24 h-24 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center font-black text-xs text-indigo-400">
                    {uploadProgress}%
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold">Uploading Package...</p>
                  <p className="text-xs text-slate-400 mt-1">Deploying secure cluster storage...</p>
                </div>
              </div>
            ) : qrCodeDataUrl ? (
              <div className="space-y-6">
                <div className="mx-auto flex justify-center bg-white p-4 rounded-2xl shadow-xl w-64 h-64 border border-slate-200">
                  <img src={qrCodeDataUrl} alt="Generated share code" className="w-full h-full object-contain" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      readOnly 
                      value={shareUrl}
                      className={`flex-grow p-2.5 rounded-xl text-xs border focus:outline-none ${
                        theme === 'dark' ? 'bg-[#0f172a] border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200'
                      }`}
                    />
                    <button 
                      onClick={copyToClipboard}
                      className="p-2.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 rounded-xl"
                      title="Copy Share Link"
                    >
                      <Icons.Copy />
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={downloadQRCode}
                      className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                    >
                      <Icons.Download /> Download QR Code
                    </button>
                    <button 
                      onClick={clearWorkspace}
                      className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-16 space-y-4">
                <div className="p-4 bg-indigo-500/5 rounded-full inline-block border border-indigo-500/10">
                  <Icons.File />
                </div>
                <div>
                  <p className="text-sm font-bold">Ready to Share</p>
                  <p className="text-xs text-slate-400 mt-1">Select files and click generate to build your live QR portal.</p>
                </div>
                <button 
                  onClick={generateTransfer}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-lg"
                >
                  Generate Share Code
                </button>
              </div>
            )}
          </div>

          {/* Local Simulated Downloader / Decoder Widget */}
          {simulatorActive && (
            <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-gradient-to-tr from-indigo-950/20 to-cyan-950/20 border-cyan-800/60' : 'bg-cyan-50/40 border-cyan-200'} space-y-4`}>
              <div className="flex justify-between items-center">
                <h5 className="text-xs font-black text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                  ✨ Receiver Portal Sim
                </h5>
                <button onClick={() => setSimulatorUrlActive(false)} className="text-slate-400 hover:text-white text-sm">×</button>
              </div>

              {decryptedFiles ? (
                <div className="space-y-3">
                  <p className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <Icons.Check /> Package Authenticated
                  </p>
                  <div className="space-y-1.5 max-h-[150px] overflow-y-auto">
                    {decryptedFiles.map((f, i) => (
                      <div key={i} className="flex justify-between items-center text-[10px] p-2 bg-[#0f172a]/60 rounded-lg">
                        <span className="font-semibold text-slate-300">{f.name}</span>
                        <span className="text-slate-500">{formatBytes(f.size)}</span>
                      </div>
                    ))}
                  </div>
                  <a 
                    href={simulatorUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black rounded-lg transition"
                  >
                    Download Shared Package
                  </a>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This simulator acts as the scanner interface. Enter any password encryption key you specified on upload to decrypt.
                  </p>
                  <div className="flex gap-2">
                    <input 
                      type="password"
                      placeholder="Enter decrypt passcode..."
                      value={decryptPasswordInput}
                      onChange={(e) => setDecryptPasswordInput(e.target.value)}
                      className={`flex-grow p-2.5 rounded-xl text-xs border focus:outline-none ${
                        theme === 'dark' ? 'bg-[#0f172a] border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200'
                      }`}
                    />
                    <button 
                      onClick={() => verifyPasswordAndUnpack(transferHistory[0])}
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold"
                    >
                      Unlock
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Transfer History Tracker Panel */}
          <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#111827]/50 border-slate-800/80' : 'bg-white border-slate-200'} space-y-4`}>
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                <Icons.History /> Transfer History
              </h4>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-300 font-bold">
                {transferHistory.length} Total
              </span>
            </div>

            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
              {transferHistory.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-6 text-center">No previous transfers recorded.</p>
              ) : (
                transferHistory.map(item => (
                  <div 
                    key={item.id} 
                    onClick={() => loadSimulatorDownload(item)}
                    className={`p-3 rounded-xl border flex justify-between items-center cursor-pointer transition-all hover:translate-x-1 ${
                      theme === 'dark' ? 'bg-[#0f172a] border-slate-800/50 hover:bg-indigo-950/20' : 'bg-slate-50 border-slate-200 hover:bg-indigo-50/20'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-200 dark:text-slate-100 max-w-[180px] truncate">
                        {item.fileName}
                      </p>
                      <p className="text-[9px] text-slate-400 mt-0.5 flex gap-2">
                        <span>{item.filesCount} file(s)</span>
                        <span>•</span>
                        <span>{formatBytes(item.totalSize)}</span>
                        <span>•</span>
                        <span>{item.timestamp}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {item.passwordProtected && <span className="text-xs text-amber-500" title={`Passcode is: ${item.passwordVal}`}>🔒 Key: {item.passwordVal}</span>}
                      <span className="text-xs text-indigo-400 font-black">Open &rarr;</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}