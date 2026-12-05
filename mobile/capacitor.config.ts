import type { CapacitorConfig } from "@capacitor/cli";

// La app nativa carga Talki desde producción: el backend, la sesión y la voz
// en vivo son los mismos que en la web, sin duplicar código.
const config: CapacitorConfig = {
  appId: "com.thropic.talki",
  appName: "Talki",
  webDir: "www",
  server: {
    url: "https://talki-tb2.vercel.app/dashboard",
    allowNavigation: ["talki-tb2.vercel.app"],
    errorPath: "index.html",
  },
  backgroundColor: "#0b0b12",
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: "#0b0b12",
      showSpinner: false,
    },
    StatusBar: { style: "DARK", backgroundColor: "#0b0b12", overlaysWebView: false },
  },
  ios: { contentInset: "automatic" },
  android: { allowMixedContent: false },
};

export default config;
