/**
 * Background service worker (Manifest V3).
 *
 * Runs in the extension context, not inside web pages. Use it for long-lived
 * listeners (alarms, messages from popup/content), browserAction logic that
 * should not live in the popup, and coordination between extension parts.
 *
 * Service workers suspend when idle; do not rely on global mutable state
 * surviving indefinitely—persist via chrome.storage if needed.
 */

// Example: log once when the worker starts (visible under "service worker" on chrome://extensions).
console.log("Extension skeleton: service worker started.");
