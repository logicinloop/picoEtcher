module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        neonPurple: "#b72aff",
        neonPink: "#ff00ff",
        darkBg: "#0d0d0d",
        cardBg: "#1a1a1a",
        borderPurple: "#8a2be2"
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 10px #e94bacff, 0 0 20px #f563e1ff, 0 0 30px #d18ef3ff",
        neonPink: "0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff"
      },
      keyframes: {
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: 0.99 },
          '20%, 22%, 24%, 55%': { opacity: 0.4 },
        },
        glow: {
          '0%, 100%': { textShadow: '0 0 5px #b72aff, 0 0 10px #b72aff, 0 0 20px #b72aff' },
          '50%': { textShadow: '0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff' },
        }
      },
      animation: {
        flicker: "flicker 3s infinite",
        glow: "glow 2s infinite alternate"
      }
    }
  },
  plugins: [],
};
