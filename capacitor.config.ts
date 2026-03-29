import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.learntocode.app',
  appName: 'LearnToCode',
  webDir: 'dist',
  // HTTPS scheme helps the WebView behave like a secure origin (PWA / SW / storage).
  server: {
    androidScheme: 'https',
  },
};

export default config;
