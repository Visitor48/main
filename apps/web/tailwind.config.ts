import type { Config } from 'tailwindcss';
const config: Config = { content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], theme:{ extend:{ colors:{ noir:'#0f0f14', brass:'#b08d57', blood:'#8b1d1d' } } }, plugins:[] };
export default config;
