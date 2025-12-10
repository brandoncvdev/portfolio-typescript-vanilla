/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_TRACK_USER: string;
  readonly VITE_TRACK_PASS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Navigator {
  deviceMemory?: number;
  connection?: {
    downlink: number;
    effectiveType: string;
  };
}
