import { Show } from "@clerk/react";
import { useEvents } from "./hooks/useEvents";
import { AuthGate } from "./components/AuthGate";
import { TopBar } from "./components/TopBar";
import { EventsToolbar } from "./components/EventsToolbar";
import { EventCard } from "./components/EventCard";
import "./styles/events.scss";

function EventsDashboard() {
  const {
    events,
    filteredEvents,
    votedCount,
    loading,
    votingId,
    error,
    clearError,
    search,
    setSearch,
    filter,
    setFilter,
    vote,
  } = useEvents();

  return (
    <>
      <TopBar votedCount={votedCount} totalEvents={events.length} />

      <main className="octoi-main">
        <EventsToolbar
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
        />

        {error && (
          <div role="alert" className="octoi-error">
            <span>{error}</span>
            <button
              type="button"
              onClick={clearError}
              className="octoi-error__dismiss"
            >
              Dismiss
            </button>
          </div>
        )}

        {loading ? (
          <div className="octoi-grid">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="octoi-card octoi-card--skeleton" />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="octoi-empty">
            <p className="octoi-empty__title">No matching events found</p>
            <p className="octoi-empty__hint">
              Try clearing your search or switching back to All events.
            </p>
          </div>
        ) : (
          <div className="octoi-grid">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isBusy={votingId === event.id}
                onVote={vote}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default function App() {
  return (
    <div className="octoi-shell">
      <Show when="signed-out">
        <AuthGate />
      </Show>

      <Show when="signed-in">
        <EventsDashboard />
      </Show>
    </div>
  );
}