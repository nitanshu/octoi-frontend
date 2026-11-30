import type { FilterMode } from "../types/event";

type EventsToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filter: FilterMode;
  onFilterChange: (mode: FilterMode) => void;
};

const FILTERS: ReadonlyArray<[FilterMode, string]> = [
  ["all", "All"],
  ["voted", "Voted"],
  ["top", "Top Rated"],
];

export function EventsToolbar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
}: EventsToolbarProps) {
  return (
    <section className="octoi-toolbar">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search events (e.g., Indie, Tech, Yoga)..."
        aria-label="Search events"
        className="octoi-toolbar__search"
      />

      <div className="octoi-toolbar__filters" role="group" aria-label="Filter events">
        {FILTERS.map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            onClick={() => onFilterChange(mode)}
            className={`octoi-toolbar__filter-btn ${
              filter === mode ? "octoi-toolbar__filter-btn--active" : ""
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}