

export const theme = {
  colors: {
    background: "#000000",

    surface: {
      DEFAULT: "#090909",
      secondary: "#111111",
      hover: "#181818",
    },

    border: {
      DEFAULT: "#232323",
      hover: "#3A3A3A",
    },

    text: {
      primary: "#FFFFFF",
      secondary: "#B3B3B3",
      muted: "#737373",
    },

    primary: {
      DEFAULT: "#3B82F6",
      hover: "#2563EB",
    },

    success: "#22C55E",
    warning: "#F59E0B",
    danger: "#EF4444",
  },

  radius: {
    panel: "14px",
    card: "12px",
    button: "10px",
    input: "10px",
    badge: "9999px",
  },

  spacing: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    "2xl": "24px",
    "3xl": "32px",
    "4xl": "40px",
    "5xl": "48px",
    "6xl": "64px",
  },

  animation: {
    hover: "150ms",
    click: "100ms",
    panel: "250ms",
    modal: "250ms",
    theme: "300ms",
  },

  typography: {
    font: "Geist",
    mono: "Geist Mono",

    size: {
      logo: "28px",
      heading: "24px",
      section: "18px",
      body: "14px",
      caption: "13px",
      label: "12px",
    },

    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
} as const;