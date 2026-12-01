/* Railway Mitra — automatic PWA update manager. */
"use strict";
(() => {
  if (!("serviceWorker" in navigator)) return;
  const scriptUrl = document.currentScript && document.currentScript.src;
  if (!scriptUrl) return;
  const serviceWorkerUrl = new URL("../../service-worker.js", scriptUrl);
  let reloading = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register(serviceWorkerUrl.href, {
        scope: new URL("../../", scriptUrl).pathname,
        updateViaCache: "none"
      });
      await registration.update();

      // Recheck once an hour while the app is open, and whenever it returns to foreground.
      window.setInterval(() => {
        if (document.visibilityState === "visible") registration.update().catch(() => {});
      }, 60 * 60 * 1000);

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") registration.update().catch(() => {});
      });
    } catch (error) {
      console.error("Railway Mitra auto-update check failed:", error);
    }
  });
})();
