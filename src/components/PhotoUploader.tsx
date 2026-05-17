import React, { useState, useRef } from "react";
import { Camera, Upload, X, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PhotoUploaderProps {
  onImageSelect: (base64: string) => void;
  isAnalyzing: boolean;
}

export function PhotoUploader({ onImageSelect, isAnalyzing }: PhotoUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        onImageSelect(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setIsCameraActive(false);
      alert("카메라를 시작할 수 없습니다. 권한을 확인해주세요.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(videoRef.current, 0, 0);
      const base64 = canvas.toDataURL("image/jpeg");
      
      // Stop camera
      const stream = videoRef.current.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
      
      setPreview(base64);
      setIsCameraActive(false);
      onImageSelect(base64);
    }
  };

  const reset = () => {
    setPreview(null);
    setIsCameraActive(false);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <AnimatePresence mode="wait">
        {!preview && !isCameraActive ? (
          <motion.div
            key="chooser"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col md:flex-row gap-4"
          >
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 flex flex-col items-center justify-center p-12 card border-2 border-dashed border-border-neutral hover:border-text-muted hover:bg-bg-soft transition-all group"
            >
              <Upload className="w-10 h-10 mb-4 text-text-muted group-hover:text-text-main" />
              <span className="text-lg font-light text-text-main">사진 업로드</span>
              <p className="text-sm text-text-muted mt-2 italic font-serif">얼굴 정면 사진을 선택하세요</p>
            </button>

            <button
              onClick={startCamera}
              className="flex-1 flex flex-col items-center justify-center p-12 card bg-text-main text-white hover:bg-gray-800 transition-all group border-none"
            >
              <Camera className="w-10 h-10 mb-4 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="text-lg font-light tracking-wide">실시간 촬영</span>
              <p className="text-sm text-white/60 mt-2 italic font-serif">카메라로 바로 진단하기</p>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </motion.div>
        ) : isCameraActive ? (
          <motion.div
            key="camera"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative rounded-3xl overflow-hidden bg-black aspect-square"
          >
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
              <button
                onClick={() => {
                  const stream = videoRef.current?.srcObject as MediaStream;
                  stream?.getTracks().forEach(track => track.stop());
                  setIsCameraActive(false);
                }}
                className="p-4 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30"
              >
                <X className="w-6 h-6" />
              </button>
              <button
                onClick={capturePhoto}
                className="p-6 rounded-full bg-white text-black hover:bg-gray-100 shadow-xl"
              >
                <div className="w-6 h-6 rounded-full border-2 border-black" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square group"
          >
            <img src={preview!} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute top-4 right-4">
              <button
                onClick={reset}
                className="p-2 rounded-full bg-white/80 backdrop-blur-md text-gray-800 hover:bg-white shadow-lg transition-all"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
            {isAnalyzing && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="w-12 h-12 border-4 border-white border-t-transparent rounded-full mb-4"
                  />
                  <p className="text-white font-medium">퍼스널 컬러 분석 중...</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
