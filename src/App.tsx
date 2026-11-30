import { useEffect, useState } from "react";
import { Show, SignIn, SignUp, UserButton, useAuth } from "@clerk/react";
import { apiClient } from "./lib/apiClient";

type EventItem = {
  id: number;
  title: string;
  upvotes_count: number;
  downvotes_count: number;
  total_votes_count: number;
  current_user_vote: "upvote" | "downvote" | null;
};

function EventsList() {
  const { getToken } = useAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .get<EventItem[]>("/api/events", getToken)
      .then(setEvents)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [getToken]);

  const handleVote = async (eventId: number, direction: "upvote" | "downvote") => {
    try {
      setVotingId(eventId);
      setError(null);

      const updated = await apiClient.post<EventItem>(
        `/api/events/${eventId}/${direction}`,
        getToken
      );

      setEvents((prev) =>
        prev.map((ev) => (ev.id === updated.id ? updated : ev))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Vote failed");
    } finally {
      setVotingId(null);
    }
  };

  if (loading) {
    return <p>Loading events...</p>;
  }

  return (
    <div style={{ maxWidth: 640, margin: "2rem auto", padding: "0 1rem" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h1>Events</h1>
        <UserButton />
      </header>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <div style={{ display: "grid", gap: "1rem" }}>
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: "1rem",
              textAlign: "center",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{event.title}</h3>
            <p>
              Total Votes: <strong>{event.total_votes_count}</strong> (👍{" "}
              {event.upvotes_count} | 👎 {event.downvotes_count})
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem" }}>
              <button
                type="button"
                disabled={votingId === event.id}
                onClick={() => handleVote(event.id, "upvote")}
                style={{
                  fontWeight: event.current_user_vote === "upvote" ? "bold" : "normal",
                }}
              >
                Upvote {event.current_user_vote === "upvote" ? "✓" : ""}
              </button>
              <button
                type="button"
                disabled={votingId === event.id}
                onClick={() => handleVote(event.id, "downvote")}
                style={{
                  fontWeight: event.current_user_vote === "downvote" ? "bold" : "normal",
                }}
              >
                Downvote {event.current_user_vote === "downvote" ? "✓" : ""}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [authView, setAuthView] = useState<"sign-in" | "sign-up">("sign-in");

  return (
    <>
      <Show when="signed-out">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "3rem",
            gap: "1rem",
          }}
        >
          {authView === "sign-in" ? <SignIn /> : <SignUp />}
          <button
            type="button"
            onClick={() =>
              setAuthView(authView === "sign-in" ? "sign-up" : "sign-in")
            }
          >
            {authView === "sign-in"
              ? "Need an account? Sign up"
              : "Already have an account? Sign in"}
          </button>
        </div>
      </Show>

      <Show when="signed-in">
        <EventsList />
      </Show>
    </>
  );
}