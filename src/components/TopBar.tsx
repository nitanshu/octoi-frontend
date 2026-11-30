import { UserButton } from "@clerk/react";

type TopBarProps = {
  votedCount: number;
  totalEvents: number;
};

export function TopBar({ votedCount, totalEvents }: TopBarProps) {
  return (
    <header className="octoi-header">
      <div className="octoi-header__inner">
        <div className="octoi-header__brand">
          <span className="octoi-badge">OCTOI</span>
          <div>
            <h1 className="octoi-header__title">Events</h1>
            <p className="octoi-header__subtitle">
              One vote per event · Click an active vote to toggle off
            </p>
          </div>
        </div>

        <div className="octoi-header__actions">
          <span className="octoi-stat-pill">
            Your votes: <strong>{votedCount}</strong> / {totalEvents}
          </span>
          <UserButton />
        </div>
      </div>
    </header>
  );
}