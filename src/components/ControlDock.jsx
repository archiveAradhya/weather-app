import { Crosshair, Mic, RotateCcw, Thermometer, Volume2, VolumeX } from 'lucide-react';
import { unitOptions } from '../utils/constants.js';

const ControlDock = ({
  units,
  onToggleUnits,
  onUseLocation,
  onVoiceSearch,
  listening,
  soundEnabled,
  onToggleSound,
  onRefresh,
}) => (
  <nav className="control-dock fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full p-2">
    <button
      type="button"
      onClick={onUseLocation}
      className="dock-button"
      aria-label="Use current location"
      title="Use current location"
    >
      <Crosshair className="h-5 w-5" />
    </button>
    <button
      type="button"
      onClick={onVoiceSearch}
      className="dock-button"
      aria-label="Voice search"
      title="Voice search"
    >
      <Mic className={`h-5 w-5 ${listening ? 'text-rose-200' : ''}`} />
    </button>
    <button
      type="button"
      onClick={onToggleUnits}
      className="dock-button gap-1 px-4"
      aria-label="Toggle temperature unit"
      title="Toggle temperature unit"
    >
      <Thermometer className="h-5 w-5" />
      <span className="text-xs font-bold">{unitOptions[units]}</span>
    </button>
    <button
      type="button"
      onClick={onToggleSound}
      className="dock-button"
      aria-label={soundEnabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
      title={soundEnabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
    >
      {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </button>
    <button type="button" onClick={onRefresh} className="dock-button" aria-label="Refresh weather" title="Refresh weather">
      <RotateCcw className="h-5 w-5" />
    </button>
  </nav>
);

export default ControlDock;
