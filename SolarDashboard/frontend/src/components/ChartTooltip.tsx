import { createPortal } from 'react-dom';
import {
  isValidTemp,
  isValidCloud,
  isValidPanelV,
  isValidPanelI,
  isValidPanelW,
  isValidBatV,
  isValidBatI,
  isValidBatW,
} from '../utils/sensorValidation';

export default function ChartTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    
    const validIBat = isValidBatI(data.i_bat) ? Number(data.i_bat) : null;
    const validWBat = isValidBatW(data.w_bat) ? Number(data.w_bat) : null;
    const validVBat = isValidBatV(data.v_bat) ? Number(data.v_bat) : null;
    const validVPan = isValidPanelV(data.v_pan) ? Number(data.v_pan) : null;
    const validIPan = isValidPanelI(data.i_pan) ? Number(data.i_pan) : null;
    const validWPan = isValidPanelW(data.w_pan) ? Number(data.w_pan) : null;
    const validTemp = isValidTemp(data.t_box) ? Number(data.t_box) : null;
    const validCloud = isValidCloud(data.cloud) ? Number(data.cloud) : null;

    const isCharging = validIBat !== null && validIBat < 0;
    const isDischarging = validIBat !== null && validIBat > 0;
    let batStatus = 'Inattiva';
    let batColor = 'text-slate-400';
    let batIcon = '🔋';
    
    if (isCharging) {
        batStatus = 'Ricarica';
        batColor = 'text-emerald-400';
        batIcon = '⚡';
    } else if (isDischarging) {
        batStatus = 'Scarica';
        batColor = 'text-red-400';
        batIcon = '🔌';
    }

    const hudContent = (
      <div className="flex flex-col md:flex-row w-full justify-between items-center gap-2 p-2">
        <div className="flex items-center gap-4 text-slate-400 border-b md:border-b-0 md:border-r border-slate-700/50 pb-2 md:pb-0 md:pr-4 w-full md:w-auto justify-between">
          <span className="font-bold text-slate-200">{label}</span>
          <span className="flex gap-3 text-xs">
            <span>🌡️ {validTemp !== null ? `${validTemp.toFixed(1)}°` : '--'}</span>
            <span>☁️ {validCloud !== null ? `${Math.round(validCloud * 100)}%` : '--'}</span>
          </span>
        </div>
        
        <div className="flex-1 w-full grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
             <div>
               <div className="text-yellow-400 font-bold text-xs">☀️ Pannello</div>
               <div className="font-mono text-slate-400 text-[10px]">{validVPan !== null ? validVPan.toFixed(1) : '--'}V • {validIPan !== null ? validIPan.toFixed(1) : '--'}A</div>
             </div>
             <div className="font-mono text-slate-100 font-bold">{validWPan !== null ? validWPan.toFixed(1) : '--'} W</div>
          </div>
          <div className="flex items-center justify-between">
             <div>
               <div className={`font-bold text-xs ${batColor}`}>{batIcon} {batStatus}</div>
               <div className="font-mono text-slate-400 text-[10px]">{validVBat !== null ? validVBat.toFixed(1) : '--'}V • {validIBat !== null ? validIBat.toFixed(1) : '--'}A</div>
             </div>
             <div className="font-mono text-slate-100 font-bold">{validWBat !== null ? Math.abs(validWBat).toFixed(1) : '--'} W</div>
          </div>
        </div>
      </div>
    );

    const hudContainer = document.getElementById('chart-hud');
    if (hudContainer) {
      return createPortal(hudContent, hudContainer);
    }
  }
  return null; // Return null so the default floating tooltip is completely hidden
}
