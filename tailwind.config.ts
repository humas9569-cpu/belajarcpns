import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Palet landing page "kertas ujian": krem kertas, tinta hangat, dan tiga warna rumpun SKD.
        kertas: {
          DEFAULT: "#f6f0e4",
          kartu: "#fffdf7",
          naik: "#efe7d6",
          garis: "#e3dac8",
          tinta: "#1c1b18",
          "tinta-2": "#4a453b",
          redup: "#6b655a",
          twk: "#c2452d",
          tiu: "#235e9c",
          tkp: "#2f7d5b",
          // Permukaan aplikasi peserta: hampir netral, rona hangat tipis, sidebar tinta gelap.
          latar: "#f8f7f4",
          sorot: "#f1efea",
          gelap: "#1c1b18",
          "gelap-naik": "#262421",
          "gelap-teks": "#efe9de",
          "gelap-teks-2": "#aaa398",
          "gelap-redup": "#8a847a",
          // Panel admin (tema gelap): lapisan permukaan dari paling dalam ke paling naik.
          "gelap-dasar": "#12110f",
          "gelap-latar": "#161513",
          "gelap-kartu": "#1c1a18",
          // Status semantik yang diredam agar tetap terbaca di permukaan gelap admin.
          "gelap-lulus": "#7fbf9a",
          "gelap-gagal": "#e0a090",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgb(15 23 42 / 0.05), 0 1px 2px -1px rgb(15 23 42 / 0.05)",
        card: "0 2px 8px -2px rgb(15 23 42 / 0.06), 0 1px 4px -1px rgb(15 23 42 / 0.04)",
        float: "0 12px 28px -6px rgb(15 23 42 / 0.1), 0 8px 10px -6px rgb(15 23 42 / 0.04)",
      },
      transitionTimingFunction: {
        fluid: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        "250": "250ms",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
