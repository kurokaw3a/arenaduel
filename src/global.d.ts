/// <reference types="vite/client" />
interface ObjectConstructor { entries(o: any): [string, any][]; values(o: any): any[]; }
interface Window { webkitAudioContext: typeof AudioContext; }
interface Document { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void; }
interface HTMLElement { webkitRequestFullscreen?: () => void; }
