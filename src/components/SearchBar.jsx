import { Crosshair, Loader2, Mic, MicOff, Search } from 'lucide-react';

const SearchBar = ({
  value,
  onChange,
  onSubmit,
  loading,
  onUseLocation,
  onVoiceSearch,
  listening,
  voiceSupported = true,
}) => (
  <form onSubmit={onSubmit} className="search-glass flex w-full items-center gap-2 rounded-full p-2">
    <button
      type="button"
      onClick={onUseLocation}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white shadow-lg ring-1 ring-white/15 transition hover:scale-105 hover:bg-white/18 focus:outline-none focus:ring-2 focus:ring-white/40"
      aria-label="Use current location"
      title="Use current location"
    >
      <Crosshair className="h-5 w-5" />
    </button>

    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search city"
      aria-label="Search weather by city"
      className="min-w-0 flex-1 bg-transparent px-1 text-base font-medium text-white placeholder:text-white/48 focus:outline-none"
    />

    <button
      type="button"
      onClick={onVoiceSearch}
      disabled={!voiceSupported}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white shadow-lg ring-1 ring-white/15 transition hover:scale-105 hover:bg-white/18 focus:outline-none focus:ring-2 focus:ring-white/40 disabled:cursor-not-allowed disabled:opacity-45"
      aria-label="Voice search"
      title={voiceSupported ? 'Voice search' : 'Voice search unavailable'}
    >
      {listening ? <MicOff className="h-5 w-5 text-rose-200" /> : <Mic className="h-5 w-5" />}
    </button>

    <button
      type="submit"
      disabled={loading}
      className="grid h-11 min-w-11 place-items-center rounded-full bg-white px-4 text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/55 disabled:cursor-not-allowed disabled:opacity-70"
      aria-label="Search"
      title="Search"
    >
      {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
    </button>
  </form>
);

export default SearchBar;
