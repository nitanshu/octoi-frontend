import type { EventItem, VoteDirection } from "../types/event";

type EventCardProps = {
  event: EventItem;
  isBusy: boolean;
  onVote: (eventId: number, direction: VoteDirection) => void;
};

export function EventCard({ event, isBusy, onVote }: EventCardProps) {
  const isUpvoted = event.current_user_vote === "upvote";
  const isDownvoted = event.current_user_vote === "downvote";
  const netScore = event.upvotes_count - event.downvotes_count;
  const upvotePct =
    event.total_votes_count > 0
      ? Math.round((event.upvotes_count / event.total_votes_count) * 100)
      : 0;

  const scoreClass =
    netScore > 0
      ? "octoi-card__score--positive"
      : netScore < 0
        ? "octoi-card__score--negative"
        : "";

  return (
    <article className="octoi-card">
      <div className="octoi-card__top">
        <h2 className="octoi-card__title">{event.title}</h2>
        <span className={`octoi-card__score ${scoreClass}`}>
          {netScore > 0 ? `+${netScore}` : netScore} net
        </span>
      </div>

      <div className="octoi-card__metrics">
        <span>
          Total votes: <strong>{event.total_votes_count}</strong>
        </span>
        <span className="octoi-card__breakdown">
          👍 {event.upvotes_count} · 👎 {event.downvotes_count}
        </span>
      </div>

      <div className="octoi-card__bar" aria-hidden="true">
        <div className="octoi-card__bar-fill" style={{ width: `${upvotePct}%` }} />
      </div>

      <div className="octoi-card__actions">
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onVote(event.id, "upvote")}
          className={`octoi-vote-btn ${
            isUpvoted ? "octoi-vote-btn--upvote-active" : ""
          }`}
        >
          <span>{isBusy && isUpvoted ? "Saving..." : "Upvote"}</span>
          {isUpvoted && <strong>✓</strong>}
        </button>

        <button
          type="button"
          disabled={isBusy}
          onClick={() => onVote(event.id, "downvote")}
          className={`octoi-vote-btn ${
            isDownvoted ? "octoi-vote-btn--downvote-active" : ""
          }`}
        >
          <span>{isBusy && isDownvoted ? "Saving..." : "Downvote"}</span>
          {isDownvoted && <strong>✓</strong>}
        </button>
      </div>
    </article>
  );
}