import { motion } from "motion/react";
import { PersonalColorAnalysis } from "../types";
import { ColorSwatch } from "./ColorSwatch";
import { Sparkles, Palette, User, Shirt, Scissors, AlertCircle, Info, X, RefreshCw } from "lucide-react";

interface AnalysisResultViewProps {
  data: PersonalColorAnalysis;
}

export function AnalysisResultView({ data }: AnalysisResultViewProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 pb-20"
    >
      {/* Sidebar: Portrait & Basic Info */}
      <aside className="w-full lg:w-1/3 flex flex-col gap-6">
        <motion.div variants={itemVariants} className="card p-8 flex flex-col items-center text-center">
          <div className="w-48 h-48 bg-gray-100 rounded-full mb-6 border-4 border-white shadow-md overflow-hidden flex items-center justify-center">
             <User className="w-12 h-12 text-gray-300" />
          </div>
          <h1 className="text-3xl font-light mb-2 font-serif text-text-main">분석 결과</h1>
          <p className="text-sm text-text-muted mb-6 italic leading-relaxed">
            "{data.summary}"
          </p>
          
          <div className="w-full grid grid-cols-2 gap-3 mt-2">
            <div className={`p-4 rounded-xl border text-center ${data.tone_direction === 'cool' ? 'bg-sky-50 border-sky-100' : 'bg-orange-50 border-orange-100'}`}>
              <span className={`block text-[10px] uppercase font-bold tracking-widest ${data.tone_direction === 'cool' ? 'text-sky-400' : 'text-orange-400'}`}>Tone</span>
              <span className={`text-xl font-medium ${data.tone_direction === 'cool' ? 'text-sky-700' : 'text-orange-700'}`}>
                {data.tone_direction.toUpperCase()}
              </span>
            </div>
            <div className="bg-bg-soft border border-border-neutral p-4 rounded-xl text-center">
              <span className="block text-[10px] uppercase font-bold text-text-muted tracking-widest">Season</span>
              <span className="text-lg font-medium text-text-main">{data.season_type}</span>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-bg-soft rounded-xl text-[11px] text-left leading-relaxed text-text-muted italic flex gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{data.disclaimer}</span>
          </div>
        </motion.div>

        {/* Analysis Detail Sidebar Card */}
        <motion.div variants={itemVariants} className="card p-8">
          <h2 className="section-title">Analysis Detail</h2>
          <div className="space-y-5">
            {[
              { label: "피부 톤", value: data.analysis.skin_tone },
              { label: "명도", value: data.analysis.brightness },
              { label: "채도", value: data.analysis.saturation },
              { label: "대비감", value: data.analysis.contrast },
              { label: "이미지", value: data.analysis.overall_impression.split(".")[0] }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-start gap-4">
                <span className="text-[11px] font-bold text-text-main whitespace-nowrap uppercase tracking-widest">{item.label}</span>
                <span className="text-[11px] text-text-muted text-right italic">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col gap-6">
        {/* Colors Palette Card */}
        <motion.div variants={itemVariants} className="card p-8 min-h-[300px]">
          <h2 className="section-title">Color Palette Recommendation</h2>
          
          <div className="mb-8">
            <p className="text-[11px] font-bold text-accent-cool uppercase tracking-widest mb-4">Best Palette</p>
            <div className="flex flex-wrap gap-4">
              {data.recommended_colors.map((color, idx) => (
                <ColorSwatch key={idx} color={color} delay={idx * 0.05} />
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold text-red-400 uppercase tracking-widest mb-4">Colors to Avoid</p>
            <div className="flex flex-wrap gap-4 opacity-80">
              {data.avoid_colors.map((color, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5 grayscale opacity-60">
                  <div className="w-10 h-10 rounded-[6px] border border-black/5" style={{ backgroundColor: color.hex }} />
                  <span className="text-[9px] text-text-muted uppercase tracking-tight line-through">{color.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Beauty & Styling Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={itemVariants} className="card p-8">
            <h2 className="section-title">Beauty & Styling</h2>
            <div className="space-y-6">
              <div className="flex gap-5">
                <div className="w-12 h-12 bg-accent-warm/10 rounded-full flex items-center justify-center flex-shrink-0 text-xl shadow-inner italic">💄</div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] mb-1 text-text-main">Lips & Blush</p>
                  <p className="text-[12px] leading-relaxed text-text-muted italic">
                    {[...data.makeup_recommendations.lip, ...data.makeup_recommendations.blush].join(", ")}
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="w-12 h-12 bg-accent-cool/10 rounded-full flex items-center justify-center flex-shrink-0 text-xl shadow-inner italic">💇🏻‍♀️</div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] mb-1 text-text-main">Hair Colors</p>
                  <p className="text-[12px] leading-relaxed text-text-muted italic">{data.hair_recommendations.join(", ")}</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="w-12 h-12 bg-bg-soft rounded-full flex items-center justify-center flex-shrink-0 text-xl shadow-inner italic">👗</div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] mb-1 text-text-main">Fashion Tips</p>
                  <p className="text-[12px] leading-relaxed text-text-muted italic">{data.fashion_recommendations.join(", ")}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card p-8 bg-[#FDFDFD] flex flex-col border-accent-cool/20">
            <h2 className="section-title text-center uppercase">Expert Style Tip</h2>
            <div className="flex-1 flex items-center justify-center px-4 py-8">
              <p className="text-sm md:text-base leading-relaxed italic text-gray-600 text-center font-serif">
                "{data.style_tip}"
              </p>
            </div>
            <div className="text-[9px] text-text-muted/40 uppercase tracking-[0.2em] mt-auto flex justify-between items-center">
              <span>Personal Report v2.0</span>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-text-main transition-colors flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> RETEST
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}
