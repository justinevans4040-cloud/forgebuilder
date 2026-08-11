import type { CSSProperties, ReactNode } from "react";

export function Shell({
  brand,
  children,
  nav,
}: {
  brand: string;
  nav?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.brand}>{brand}</div>
        <div style={styles.company}>ForgeFront Systems</div>
        {nav}
      </header>
      <main style={styles.main}>{children}</main>
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        ...styles.btn,
        ...(variant === "ghost" ? styles.btnGhost : styles.btnPrimary),
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {children}
    </button>
  );
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={styles.panel}>
      <h2 style={styles.panelTitle}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  app: {
    minHeight: "100vh",
    background: "var(--ff-bg, #0b0b0c)",
    color: "var(--ff-text, #f5f5f5)",
    fontFamily: "var(--ff-font-body, Segoe UI, system-ui, sans-serif)",
  },
  header: {
    display: "flex",
    alignItems: "baseline",
    gap: 16,
    padding: "16px 24px",
    borderBottom: "1px solid var(--ff-border, #2a2a2e)",
    background: "var(--ff-bg-elevated, #141416)",
  },
  brand: {
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  company: {
    color: "var(--ff-crimson, #c8102e)",
    fontSize: 13,
    fontWeight: 600,
  },
  main: {
    padding: 24,
    maxWidth: 960,
    margin: "0 auto",
  },
  btn: {
    border: "none",
    borderRadius: 4,
    padding: "10px 16px",
    cursor: "pointer",
    fontWeight: 600,
  },
  btnPrimary: {
    background: "var(--ff-crimson, #c8102e)",
    color: "#fff",
  },
  btnGhost: {
    background: "transparent",
    color: "var(--ff-text, #f5f5f5)",
    border: "1px solid var(--ff-border, #2a2a2e)",
  },
  panel: {
    background: "var(--ff-surface, #1a1a1d)",
    border: "1px solid var(--ff-border, #2a2a2e)",
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
  },
  panelTitle: {
    margin: "0 0 12px",
    fontSize: 18,
  },
};
