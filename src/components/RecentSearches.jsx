import { Clock3, X } from 'lucide-react';

const RecentSearches = ({ searches, onSelect, onClear }) => (
  <section className="dashboard-card rounded-[2rem] p-5">
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Recent Searches</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Quick return</h2>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-white/70 ring-1 ring-white/10 transition hover:bg-white/16"
        aria-label="Clear recent searches"
        title="Clear recent searches"
      >
        <X className="h-4 w-4" />
      </button>
    </div>

    <div className="flex flex-wrap gap-2">
      {searches.length ? (
        searches.map((search) => (
          <button
            key={search.label}
            type="button"
            onClick={() => onSelect(search.name)}
            className="inline-flex items-center gap-2 rounded-full bg-white/9 px-4 py-2 text-sm font-semibold text-white/70 ring-1 ring-white/10 transition hover:bg-white/16 hover:text-white"
          >
            <Clock3 className="h-4 w-4" />
            {search.label}
          </button>
        ))
      ) : (
        <p className="text-sm font-medium text-white/48">Recent cities will appear here.</p>
      )}
    </div>
  </section>
);

export default RecentSearches;
