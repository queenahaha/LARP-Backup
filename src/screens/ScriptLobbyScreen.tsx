import { ScriptCover } from '../components/ScriptCover';
import React, { useState } from 'react';
import { OralGameIndex } from '../features/OralGame/OralGameIndex';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AppPhase } from '../types';
import { SCRIPTS } from '../data/scripts';

interface ScriptLobbyScreenProps {
  setPhase: (p: AppPhase) => void;
  setPreviewScript: (s: typeof SCRIPTS[0] | null) => void;
}

export const ScriptLobbyScreen: React.FC<ScriptLobbyScreenProps> = ({ setPhase, setPreviewScript }) => {
  const [showOralGame, setShowOralGame] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl w-full space-y-12">
      {/* 頂部標題與按鈕區 */}
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold">劇本挑選大廳</h2>
          <p className="text-slate-500">選擇一個感興趣的劇本，開始您的沉浸式表達體驗</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setShowOralGame(true)}
            className="btn-primary flex items-center gap-2"
          >
            單人表達能力訓練
          </button>
          
          <button
            onClick={() => setPhase('lobby')}
            className="btn-secondary flex items-center gap-2"
          >
            <ChevronLeft size={20} /> 返回教學
          </button>
        </div>
      </div>

      {/* 劇本列表網格 */}
      <div className="grid md:grid-cols-2 gap-10">
        {SCRIPTS.map((script) => (
          <motion.div
            key={script.id}
            whileHover={{ y: -10 }}
            onClick={() => { setPreviewScript(script); setPhase('script_detail'); }}
            className="group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 transition-all hover:shadow-2xl"
          >
            {/* 封面展示區：移除所有標籤與文字疊加 */}
            <div className="relative aspect-[2/3] h-80 mx-auto mt-8 overflow-hidden rounded-lg group-hover:scale-105 transition-transform duration-700">
              <ScriptCover scriptId={script.id} />
              {/* 只保留底部的淡入陰影增加層次感，不再放文字 */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* 劇本資訊內容區（僅保留簡介、難度與按鈕） */}
            <div className="p-8 space-y-4">
              <p className="text-slate-600 text-lg font-medium leading-relaxed">
                「{script.brief}」
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">難度</span>
                  <span className="text-amber-500 font-bold">{script.difficulty}</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-600 font-bold group-hover:translate-x-2 transition-transform">
                  查看詳情 <ChevronRight size={20} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 單人小遊戲彈出視窗 */}
      {showOralGame && (
        <div className="fixed inset-0 z-[9999] bg-white overflow-auto">
          <OralGameIndex onClose={() => setShowOralGame(false)} />
        </div>
      )}
    </motion.div>
  );
};