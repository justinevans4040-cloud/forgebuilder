/** ForgeFront subject-app visual contract: obsidian, forge crimson, gold edge. */
export const forgeTokens = {
  color: {
    bg: "#070708",
    bgElevated: "#101014",
    surface: "#17171c",
    border: "#2c2c34",
    text: "#f6f4ef",
    textMuted: "#9b9ba6",
    crimson: "#C8102E",
    crimsonHover: "#E11D3A",
    gold: "#d4b45a",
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
    sm: "8px",
    md: "14px",
    lg: "22px",
  },
} as const;

export type ForgeTokens = typeof forgeTokens;
