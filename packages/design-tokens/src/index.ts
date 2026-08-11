/** ForgeFront subject-app visual contract: red / black / white (obsidian + forge crimson). */
export const forgeTokens = {
  color: {
    bg: "#0B0B0C",
    bgElevated: "#141416",
    surface: "#1A1A1D",
    border: "#2A2A2E",
    text: "#F5F5F5",
    textMuted: "#A3A3A8",
    crimson: "#C8102E",
    crimsonHover: "#E11D3A",
    white: "#FFFFFF",
    success: "#3DDC97",
    warning: "#F5A524",
    danger: "#FF4D4F",
  },
  font: {
    display: '"Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif',
    body: '"Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif',
    mono: '"Cascadia Code", "Consolas", monospace',
  },
  space: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "40px",
  },
  radius: {
    sm: "4px",
    md: "8px",
  },
} as const;

export type ForgeTokens = typeof forgeTokens;
