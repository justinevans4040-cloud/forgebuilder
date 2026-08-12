import type { ReactNode } from "react";

export function Shell({
  brand,
  children,
  sidebar,
  topRight,
  rail,
  markSrc,
}: {
  brand: string;
  children: ReactNode;
  sidebar?: ReactNode;
  topRight?: ReactNode;
  /** Persistent right rail (suite notepad, etc.) */
  rail?: ReactNode;
  /** Full cinematic company emblem. Do not shrink to a 40px blob. */
  markSrc?: string;
}) {
  return (
    <div
      className={rail ? "ff-shell ff-shell-has-rail" : "ff-shell"}
      data-testid="ff-shell"
    >
      <aside className="ff-sidebar" data-testid="ff-sidebar">
        <div
          className={
            markSrc ? "ff-side-brand ff-side-brand-emblem" : "ff-side-brand"
          }
        >
          {markSrc ? (
            <img
              className="ff-emblem"
              src={markSrc}
              alt=""
              data-testid="ff-emblem"
            />
          ) : (
            <div className="ff-mark" aria-hidden>
              FF
            </div>
          )}
          <div>
            <div className="ff-brand" data-testid="ff-brand">
              {brand}
            </div>
            <div className="ff-company" data-testid="ff-company">
              ForgeFront Systems
            </div>
          </div>
        </div>
        {sidebar}
      </aside>
      <div className="ff-column">
        <header className="ff-header" data-testid="ff-header">
          <div className="ff-tagline" />
          <div className="ff-header-right">{topRight}</div>
        </header>
        <main className="ff-main" data-testid="ff-main">
          {children}
        </main>
      </div>
      {rail ? (
        <aside className="ff-rail" data-testid="ff-rail">
          {rail}
        </aside>
      ) : null}
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
  testId,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  disabled?: boolean;
  type?: "button" | "submit";
  testId?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-testid={testId}
      className={`ff-btn ${variant === "ghost" ? "ff-btn-ghost" : "ff-btn-primary"}`}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      {children}
    </button>
  );
}

export function Gloss({
  id,
  term,
  what,
  why,
  fail,
  children,
}: {
  id: string;
  term: string;
  what: string;
  why?: string;
  fail?: string;
  children?: ReactNode;
}) {
  return (
    <span className="ff-gloss" data-testid={`ff-gloss-${id}`}>
      <button type="button" className="ff-gloss-term" data-testid={`ff-gloss-term-${id}`}>
        {children ?? term}
      </button>
      <span className="ff-gloss-pop" role="tooltip" data-testid={`ff-gloss-pop-${id}`}>
        <strong className="ff-gloss-title">{term}</strong>
        <span className="ff-gloss-body">{what}</span>
        {why ? <span className="ff-gloss-why">{why}</span> : null}
        {fail ? <span className="ff-gloss-fail">{fail}</span> : null}
      </span>
    </span>
  );
}

export function Callout({
  variant,
  title,
  children,
  testId,
}: {
  variant: "operator" | "fail" | "example";
  title: string;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <aside
      className={`ff-callout ff-callout-${variant}`}
      data-testid={testId ?? `ff-callout-${variant}`}
    >
      <p className="ff-callout-kicker">{title}</p>
      <div>{children}</div>
    </aside>
  );
}

export function Panel({
  title,
  children,
  testId,
}: {
  title: string;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <section data-testid={testId ?? "ff-panel"}>
      <h2 className="ff-panel-title" data-testid="ff-panel-title">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
