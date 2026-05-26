/**
 * Content script (optional): not registered in manifest.json yet.
 *
 * Content scripts run in an isolated world inside matching web pages. They can
 * read/modify the DOM but do not share JavaScript globals with the page's own scripts.
 *
 * To enable: add a "content_scripts" entry to manifest.json with "matches",
 * "js": ["content/content.js"], and narrow "host_permissions" if required.
 */

console.log("Extension skeleton: content script loaded (only if registered in manifest).");
