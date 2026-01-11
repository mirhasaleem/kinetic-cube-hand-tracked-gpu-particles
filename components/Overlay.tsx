
import React from 'react';
import { AppState } from '../types';
import { Activity, Maximize, MousePointer2, Move, Video, X, Lock, Hand } from 'lucide-react';

interface OverlayProps {
  appState: AppState;
  toggleMode: () => void;
  showCalibration: boolean;
  closeCalibration: () => void;
}

const Overlay: React.FC<OverlayProps> = ({ appState, toggleMode, showCalibration, closeCalibration }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex flex-col justify-between p-6">
      {/* Header Info */}
      <div className="flex justify-between items-start">
        <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4 pointer-events-auto">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            KINETIC CUBE
          </h1>
          <div className="mt-2 space-y-1 text-xs font-mono text-white/60 uppercase tracking-tighter">
            <p>Particles: {appState.particleCount.toLocaleString()}</p>
            <p>Mode: {appState.isContained ? 'Contained' : 'Free Drift'}</p>
            <p className={appState.isGrabbed ? "text-red-400 font-bold" : ""}>
              Rotation: {appState.isGrabbed ? 'LOCKED (PINCH)' : 'ACTIVE'}
            </p>
          </div>
          <button 
            onClick={toggleMode}
            className="mt-4 w-full py-2 bg-indigo-500/20 hover:bg-indigo-500/40 border border-indigo-500/50 rounded-lg text-[10px] tracking-widest transition-colors font-bold text-indigo-300"
          >
            SWITCH TO {appState.isContained ? 'DRIFT' : 'CONTAINED'}
          </button>
        </div>

        <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4 pointer-events-auto w-48">
          <h3 className="text-[10px] uppercase tracking-tighter text-white/40 mb-3 font-bold flex items-center gap-2">
            <Activity size={12} /> Right Hand Active
          </h3>
          <div className="relative aspect-video bg-black/80 rounded-lg overflow-hidden border border-white/5 shadow-2xl">
            <video id="webcam-source" className="w-full h-full object-cover scale-x-[-1]" autoPlay playsInline muted />
            <canvas id="landmark-canvas" className="absolute inset-0 w-full h-full pointer-events-none scale-x-[-1]" />
          </div>
        </div>
      </div>

      {/* Gesture Guide */}
      <div className="flex gap-4">
        <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 pointer-events-auto max-w-sm shadow-2xl">
           <h3 className="text-[10px] font-bold text-white/30 mb-4 uppercase tracking-[0.2em]">Right Hand Control Map</h3>
           <div className="grid grid-cols-1 gap-4 text-[12px]">
             <div className="flex items-center gap-3 text-white/90">
               <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center"><Hand size={16} className="text-blue-400" /></div>
               <span>Move Finger: Rotate Cube</span>
             </div>
             <div className="flex items-center gap-3 text-white/90">
               <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center"><Maximize size={16} className="text-green-400" /></div>
               <span>Palm Open: Push Out (Zoom Out)</span>
             </div>
             <div className="flex items-center gap-3 text-white/90">
               <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center"><Video size={16} className="text-red-400" /></div>
               <span>Palm Closed: Pull In (Zoom In)</span>
             </div>
             <div className="flex items-center gap-3 text-white/90">
               <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center"><Lock size={16} className="text-yellow-400" /></div>
               <span>Pinch: Stop & Lock Rotation</span>
             </div>
           </div>
        </div>
      </div>

      {/* Calibration Modal */}
      {showCalibration && (
        <div className="fixed inset-0 pointer-events-auto flex items-center justify-center bg-black/90 backdrop-blur-xl z-[100]">
          <div className="max-w-md bg-zinc-900 border border-white/10 rounded-3xl p-10 text-center shadow-2xl">
            <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
              <Hand className="text-indigo-400" size={40} />
            </div>
            <h2 className="text-3xl font-bold mb-4 tracking-tight">Hand Tracking Ready</h2>
            <p className="text-zinc-400 text-base mb-8 leading-relaxed">
              The interface is now optimized for <strong>Right Hand</strong> gestures.
            </p>
            <ul className="text-left space-y-4 mb-10 text-sm text-zinc-300">
              <li className="flex gap-4">
                <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold">1</span>
                Move your right index finger to spin the cube.
              </li>
              <li className="flex gap-4">
                <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold">2</span>
                Open/Close your palm to adjust distance.
              </li>
              <li className="flex gap-4">
                <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold">3</span>
                Pinch index and thumb to lock orientation.
              </li>
            </ul>
            <button 
              onClick={closeCalibration}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold tracking-widest transition-all shadow-lg shadow-indigo-500/20 text-white"
            >
              INITIALIZE KINETICS
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Overlay;
