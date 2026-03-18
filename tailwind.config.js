/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Cabinet Grotesk"', '"DM Sans"', 'sans-serif'],
      },
      colors: {
        ink: { 50:'#f7f6f2', 100:'#edeae0', 200:'#d8d2c0', 300:'#c0b89a', 400:'#a39870', 500:'#8a7d58', 600:'#6e6244', 700:'#524934', 800:'#363024', 900:'#1e1a14' },
        gold: { 300:'#f0d070', 400:'#e8c44a', 500:'#d4a80a', 600:'#b08c00' },
      },
      backgroundImage: {
        noise: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.08\'/%3E%3C/svg%3E")',
      }
    }
  },
  plugins: []
}