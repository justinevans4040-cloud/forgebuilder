/// <reference types="vite/client" />

interface ForgeFrontBridge {
  companyName: string;
  appId: string;
  platform: string;
}

interface Window {
  forgefront?: ForgeFrontBridge;
}
