import type { Config } from "tailwindcss";
const colors = require("tailwindcss/colors");

export const palette = {
  blue: {
    light: "#6585a0",
    DEFAULT: "#3f6178",
    dark: "#2f4a5c",
  },
  green: {
    light: "#8fb391",
    DEFAULT: "#5a7f5c",
    dark: "#456347",
  },
  yellow: {
    light: "#d9ae5c",
    DEFAULT: "#c9922e",
    dark: "#a87822",
  },
  orange: {
    light: "#c97a50",
    DEFAULT: "#b85a2b",
    dark: "#964721",
  },
  brown: {
    DEFAULT: "#3b302a",
  },
  cream: {
    DEFAULT: "#e8dccb",
  },
  beige: {
    100: "#e9dfd2",
    200: "#ded2c2",
    300: "#c6b6a3",
    400: "#a89886",
    500: "#8a7a6b",
    600: "#6e5f52",
    700: "#574a3f",
    800: "#43372e",
    900: "#2e251f",
  },
};

/** @type {import('tailwindcss').Config} */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layout/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/library/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/helpers/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "30em", // > 480px
      sm: "40em", // > 640px
      md: "48em", // > 768px
      lg: "64em", // > 1024px
      xl: "80em", // > 1280px
    },
    colors: {
      transparent: "transparent",
      black: "#1e1814",
      white: "#f8f3ec",

      blue: palette.blue,
      green: palette.green,
      yellow: palette.yellow,
      orange: palette.orange,
      brown: palette.brown,
      cream: palette.cream,
      red: "#B22727",

      beige: palette.beige,

      background: {
        DEFAULT: palette.beige[100],
        alt: palette.beige[200],
        dark: palette.beige[200],
      },
      border: palette.beige[300],
      text: {
        light: palette.beige[500],
        DEFAULT: palette.beige[800],
        dark: palette.beige[900],
      },
      link: {
        DEFAULT: palette.orange["DEFAULT"],
        hover: palette.orange["dark"],
      },
      button: {
        DEFAULT: palette.orange["DEFAULT"],
        hover: palette.orange["dark"],
      },
    },
    extend: {
      typography: (theme: any) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": theme("colors.text.DEFAULT"),
            "--tw-prose-headings": theme("colors.text.DEFAULT"),
            "--tw-prose-lead": theme("colors.text.DEFAULT"),
            "--tw-prose-links": theme("colors.orange.DEFAULT"),
            "--tw-prose-bold": theme("colors.text.dark"),
            "--tw-prose-counters": theme("colors.text.DEFAULT"),
            "--tw-prose-bullets": theme("colors.text.light"),
            "--tw-prose-hr": theme("colors.border"),
            "--tw-prose-quotes": theme("colors.text.DEFAULT"),
            "--tw-prose-quote-borders": theme("colors.border"),
            "--tw-prose-captions": theme("colors.text.light"),
            "--tw-prose-kbd": theme("colors.text.DEFAULT"),
            "--tw-prose-code": theme("colors.text.DEFAULT"),
            "--tw-prose-pre-code": theme("colors.text.DEFAULT"),
            "--tw-prose-pre-bg": theme("colors.background.DEFAULT"),
            "--tw-prose-th-borders": theme("colors.border"),
            "--tw-prose-td-borders": theme("colors.border"),
            h2: {
              marginTop: "1.25rem",
              marginBottom: "0.625rem",
            },
            a: {
              "&:hover": {
                color: theme("colors.link['hover']"),
              },
            },
            pre: {
              padding: 0,
              backgroundColor: "transparent",
            },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
export default config;
