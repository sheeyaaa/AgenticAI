
"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    const registerServiceWorker = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });

        console.info("TCGen service worker registered.");
      } catch (error) {
        console.error("TCGen service worker registration failed:", error);
      }
    };

    void registerServiceWorker();
  }, []);

  return null;
}
