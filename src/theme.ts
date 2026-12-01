export type Theme = "light" | "dark";

const light = {
  background: "#EFEEF3", // behind every screen
  surface: "#FFFFFF", // cards, rows, inputs, tab bar
  text: "#2B2730", // titles and body text
  muted: "#65616C", // labels, dates, helper text
  border: "#D4D2D8", // card borders
  inputBorder: "#918E95", // text fields and checkboxes
  primary: "#645CBB", // main buttons, selected tab, + button
  primaryDark: "#4A43A0", // text on a selected chip
  primaryTint: "#ECEBF7", // selected chip, date boxes
  primaryDisabled: "#B9B6E0", // a button while the form is not ready
  onPrimary: "#FFFFFF", // text on a purple button
  link: "#645CBB", // "See all", "Show all"
  tagBackground: "#DDF3EF", // course tag
  tagText: "#0F5E57",
  alert: "#B4410E", // Due soon, errors, Delete, Sign out
  alertBackground: "#FDF3EE",
  alertBorder: "#F1D3C4",
  sparkle: "#A084DC", // the icon next to the Home title
};

// The dark set has the same names, so a screen never needs to know which one it is using.
const dark: typeof light = {
  background: "#18171C",
  surface: "#232129",
  text: "#F1EFF5",
  muted: "#B1ADB9",
  border: "#3A3742",
  inputBorder: "#77737F",
  primary: "#645CBB",
  primaryDark: "#C9C4F5",
  primaryTint: "#36305E",
  primaryDisabled: "#4A4570",
  onPrimary: "#FFFFFF",
  link: "#B5AFF0",
  tagBackground: "#123F3A",
  tagText: "#9FE3D8",
  alert: "#F0A27C",
  alertBackground: "#3A2219",
  alertBorder: "#6E3A24",
  sparkle: "#A084DC",
};

export type Colours = typeof light;

export const palettes = { light, dark };
