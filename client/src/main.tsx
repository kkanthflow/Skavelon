import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import emailjs from "@emailjs/browser";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import App from "./App";
import "./index.css";

/*
 * Note: the tRPC/React Query providers from the previous build were removed
 * from the client entry because no page calls the API (the contact form uses
 * EmailJS directly, and the production deployment is static on Vercel).
 * client/src/lib/trpc.ts and the server router are untouched and can be
 * re-wired here if an API-backed page is added.
 */

// Deferred third-party initialisation keeps the main thread free for first paint / INP.
const initThirdParty = () => {
  const emailJsKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (emailJsKey) {
    emailjs.init({
      publicKey: emailJsKey,
      blockHeadless: true,
      limitRate: { id: "app", throttle: 10000 },
    });
  }
};

if (document.readyState === "complete") {
  setTimeout(initThirdParty, 2500);
} else {
  window.addEventListener("load", () => setTimeout(initThirdParty, 2500));
}

function DeferredAnalytics() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(t);
  }, []);
  // The analytics endpoints only exist on Vercel deployments.
  if (!ready || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <DeferredAnalytics />
  </>,
);

// Service worker: registered after load so it never competes with first paint.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((err) => console.error("[SW] Registration failed:", err));
  });
}
