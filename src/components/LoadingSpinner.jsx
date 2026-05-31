const LoadingSpinner = ({ panel = true }) => (
  <div
    role="status"
    aria-live="polite"
    className={`${panel ? 'dashboard-card' : 'bg-white/8 ring-1 ring-white/10'} relative overflow-hidden rounded-[2rem] p-8 text-center text-white`}
  >
    <div className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-white/20 animate-shimmer" />
    <div className="relative mx-auto grid h-20 w-20 place-items-center">
      <div className="absolute inset-0 rounded-full border border-teal-300/60 animate-pulseRing" />
      <div className="h-12 w-12 rounded-full border-2 border-white/10 border-t-cyan-200 animate-spin" />
    </div>
    <p className="relative mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/58">
      Syncing atmosphere
    </p>
  </div>
);

export default LoadingSpinner;
