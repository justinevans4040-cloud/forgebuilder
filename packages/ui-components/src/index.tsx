import type { CSSProperties, ReactNode } from "react";

export function Shell({
  brand,
  children,
  sidebar,
  topRight,
}: {
  brand: string;
  children: ReactNode;
  sidebar?: ReactNode;
  topRight?: ReactNode;
}) {
  return (
    <div style={styles.app} data-testid="ff-shell">
      <aside style={styles.sidebar} data-testid="ff-sidebar">
        <div style={styles.sideBrand}>
          <div style={styles.brand} data-testid="ff-brand">
            {brand}
          </div>
          <div style={styles.company} data-testid="ff-company">
            ForgeFront Systems
          </div>
        </div>
        {sidebar}
      </aside>
      <div style={styles.column}>
        <header style={styles.header} data-testid="ff-header">
          <div style={styles.tagline}>{/* filled by page if needed */}</div>
          <div style={styles.headerRight}>{topRight}</div>
        </header>
        <main style={styles.main} data-testid="ff-main">
          {children}
        </main>
      </div>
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
    <section style={styles.panel} data-testid={testId ?? "ff-panel"}>
      <h2 style={styles.panelTitle} data-testid="ff-panel-title">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  app: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "240px 1fr",
    background: "var(--ff-bg, #0b0b0c)",
    color: "var(--ff-text, #f5f5f5)",
    fontFamily: "var(--ff-font-body, Segoe UI, system-ui, sans-serif)",
  },
  sidebar: {
    borderRight: "1px solid var(--ff-border, #2a2a2e)",
    background: "var(--ff-bg-elevated, #141416)",
    padding: "20px 14px",
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  sideBrand: {
    padding: "0 8px 8px",
    borderBottom: "1px solid var(--ff-border, #2a2a2e)",
  },
  brand: {
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  company: {
    color: "var(--ff-crimson, #c8102e)",
    fontSize: 12,
    fontWeight: 600,
    marginTop: 4,
  },
  column: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 16,
    padding: "12px 24px",
    borderBottom: "1px solid var(--ff-border, #2a2a2e)",
    minHeight: 52,
  },
  tagline: {
    flex: 1,
  },
  headerRight: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  main: {
    padding: "28px 32px 48px",
    maxWidth: 920,
    width: "100%",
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
    background: "transparent",
    border: "none",
    borderRadius: 0,
    padding: 0,
    marginBottom: 24,
  },
  panelTitle: {
    margin: "0 0 12px",
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
};
