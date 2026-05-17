/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PhotoUploader } from "./components/PhotoUploader";
import { AnalysisResultView } from "./components/AnalysisResultView";
import { PersonalColorAnalysis } from "./types";
import { Sparkles, Palette, CheckCircle2 } from "lucide-react";

export default function App() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<PersonalColorAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (base64: string) => {
    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64 }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "분석에 실패했습니다.");
      }

      const data: PersonalColorAnalysis = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setAnalyzing(false);
    }
  };

  const steps = [
    { icon: <Palette className="w-5 h-5" />, text: "조명이 밝고 화장기 없는 얼굴 준비" },
    { icon: <CheckCircle2 className="w-5 h-5" />, text: "정면 사진 촬영 또는 업로드" },
    { icon: <Sparkles className="w-5 h-5" />, text: "AI의 전문적인 퍼스널 컬러 진단" }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-serif tracking-tighter font-semibold">PALETTE AI</h1>
          <div className="hidden md:flex items-center gap-8 text-[10px] uppercase font-bold tracking-widest text-gray-400">
            <span>Home</span>
            <span>About Analysis</span>
            <span>Case Studies</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 px-6">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto space-y-16"
            >
              {/* Hero */}
              <div className="text-center space-y-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold"
                >
                  <Sparkles className="w-3 h-3" />
                  AI Powered Diagnosis
                </motion.div>
                <h2 className="text-5xl md:text-7xl font-serif leading-tight font-extralight text-gray-900">
                  당신만을 위한<br />
                  <span className="italic font-normal">퍼스널 컬러</span> 컨설팅
                </h2>
                <p className="max-w-xl mx-auto text-gray-500 text-lg font-light leading-relaxed">
                  인공지능 이미지 분석 기술로 당신의 피부 톤, 대비감, 인상을 정밀하게 분석하여 
                  가장 돋보이게 해줄 계절 타입과 컬러 팔레트를 제안합니다.
                </p>
              </div>

              {/* Uploader Section */}
              <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-gray-100">
                <PhotoUploader onImageSelect={handleAnalyze} isAnalyzing={analyzing} />
              </div>

              {/* Steps */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                {steps.map((step, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-4 p-6 card">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-bg-soft flex items-center justify-center text-text-muted shadow-inner">
                      {step.icon}
                    </div>
                    <p className="text-xs text-text-muted font-bold uppercase tracking-widest">{step.text}</p>
                  </div>
                ))}
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 rounded-2xl bg-red-50 text-red-600 text-sm text-center border border-red-100"
                >
                  {error}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <AnalysisResultView data={result} />
          )}
        </AnimatePresence>
      </main>

      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[5%] left-[5%] w-96 h-96 bg-accent-cool/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[32rem] h-[32rem] bg-accent-warm/10 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}

