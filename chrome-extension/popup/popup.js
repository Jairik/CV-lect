/**
 * Popup script: runs in the popup's isolated world when the popup opens.
 *
 * Use chrome.runtime.sendMessage to ask the service worker to do work that
 * must continue after the popup closes, and chrome.storage for small shared state.
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log("Extension skeleton: popup ready.");
});
