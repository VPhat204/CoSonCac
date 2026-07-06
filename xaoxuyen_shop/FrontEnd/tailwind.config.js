module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        "on-error-container": "#93000a",
        "surface-container-low": "#f5f5dc",
        "on-secondary-fixed-variant": "#574500",
        "tertiary": "#414141",
        "surface": "#fbfbe2",
        "primary-container": "#a52a2a",
        "on-tertiary": "#ffffff",
        "primary": "#840f16",
        "secondary-fixed": "#ffe088",
        "surface-container": "#efefd7",
        "primary-fixed-dim": "#ffb3ad",
        "on-secondary-fixed": "#241a00",
        "on-primary-fixed-variant": "#8c171b",
        "surface-bright": "#fbfbe2",
        "on-primary": "#ffffff",
        "on-tertiary-fixed": "#1c1b1b",
        "error": "#ba1a1a",
        "on-primary-container": "#ffc0bb",
        "secondary-container": "#fed65b",
        "inverse-on-surface": "#f2f2d9",
        "tertiary-fixed-dim": "#c8c6c5",
        "on-surface-variant": "#58413f",
        "inverse-primary": "#ffb3ad",
        "outline": "#8c716e",
        "on-surface": "#1b1d0e",
        "inverse-surface": "#303221",
        "on-tertiary-container": "#d1cece",
        "on-secondary": "#ffffff",
        "outline-variant": "#e0bfbc",
        "surface-dim": "#dbdcc3",
        "on-error": "#ffffff",
        "tertiary-container": "#595858",
        "surface-variant": "#e4e4cc",
        "surface-container-lowest": "#ffffff",
        "error-container": "#ffdad6",
        "on-primary-fixed": "#410004",
        "tertiary-fixed": "#e5e2e1",
        "secondary-fixed-dim": "#e9c349",
        "on-background": "#1b1d0e",
        "primary-fixed": "#ffdad7",
        "secondary": "#735c00",
        "background": "#fbfbe2",
        "on-secondary-container": "#745c00",
        "surface-tint": "#ad302f",
        "surface-container-highest": "#e4e4cc",
        "surface-container-high": "#eaead1",
        "on-tertiary-fixed-variant": "#474746"
      },
      borderRadius: {
        "DEFAULT": "0px", // Standard sharp corners
        "lg": "0px",
        "xl": "0px",
        "full": "9999px"
      },
      spacing: {
        "margin-mobile": "16px",
        "container-max": "1280px",
        "margin-desktop": "64px",
        "unit": "8px",
        "gutter": "24px"
      },
      fontFamily: {
        "headline-lg": ["Libre Caslon Text", "serif"],
        "body-lg": ["Plus Jakarta Sans", "sans-serif"],
        "body-md": ["Plus Jakarta Sans", "sans-serif"],
        "headline-lg-mobile": ["Libre Caslon Text", "serif"],
        "headline-md": ["Libre Caslon Text", "serif"],
        "label-md": ["Plus Jakarta Sans", "sans-serif"],
        "display-lg": ["Libre Caslon Text", "serif"]
      },
      fontSize: {
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }]
      }
    }
  },
  plugins: []
}
