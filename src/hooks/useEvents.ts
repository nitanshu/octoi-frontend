import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@clerk/react";
import { apiClient } from "../lib/apiClient";
import type { EventItem, FilterMode, VoteDirection } from "../types/event";

export function useEvents() {
  const { getToken } = useAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");

  useEffect(() => {
    let active = true;

    apiClient
      .get<EventItem[]>("/api/events", getToken)
      .then((data) => {
        if (active) setEvents(data);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [getToken]);

  const vote = useCallback(
    async (eventId: number, direction: VoteDirection) => {
      try {
        setVotingId(eventId);
        setError(null);

        const updated = await apiClient.post<EventItem>(
          `/api/events/${eventId}/${direction}`,
          getToken
        );

        setEvents((prev) =>
          prev.map((ev) => (ev.id === updated.id ? { ...ev, ...updated } : ev))
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to update vote");
      } finally {
        setVotingId(null);
      }
    },
    [getToken]
  );

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = events.filter((ev) => {
      const matchesQuery = !query || ev.title.toLowerCase().includes(query);
      const matchesFilter =
        filter !== "voted" || ev.current_user_vote !== null;
      return matchesQuery && matchesFilter;
    });

    if (filter === "top") {
      return [...matches].sort(
        (a, b) =>
          b.upvotes_count - b.downvotes_count - (a.upvotes_count - a.downvotes_count) ||
          b.total_votes_count - a.total_votes_count
      );
    }

    return matches;
  }, [events, search, filter]);

  const votedCount = useMemo(
    () => events.filter((ev) => ev.current_user_vote !== null).length,
    [events]
  );

  const clearError = useCallback(() => setError(null), []);

  return {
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
  };
}