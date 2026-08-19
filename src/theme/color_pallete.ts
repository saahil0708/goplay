export const ColorPalette = {
  // Option 1: The "Neon Turf" (Selected)
  // Deep, premium dark mode with blazing sporty green
  neonTurf: {
    background: "#09090B", // Rich Obsidian
    surface: "#18181B",    // Dark Zinc
    primary: "#A3E635",    // Blazing Turf Green
    secondary: "#22D3EE",  // Electric Cyan
    text: {
      default: "#FAFAFA",  // Crisp Off-White
      muted: "#A1A1AA",    // Muted Gray
    }
  },

  // Option 2: The "Sunset Court"
  // Midnight navy with vibrant athletic orange
  sunsetCourt: {
    background: "#0F172A",
    surface: "#1E293B",
    primary: "#F97316",
    secondary: "#FACC15",
    text: {
      default: "#F8FAFC",
      muted: "#94A3B8",
    }
  },

  // Option 3: The "Cyber Athletics"
  // Aggressive dark slate with neon pink and cyan
  cyberAthletics: {
    background: "#020617",
    surface: "#0F172A",
    primary: "#EC4899",
    secondary: "#06B6D4",
    text: {
      default: "#F1F5F9",
      muted: "#94A3B8",
    }
  }
};

// Export the currently active theme
export const activeTheme = ColorPalette.neonTurf;
