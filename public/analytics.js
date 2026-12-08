// Vercel Web Analytics setup. Load before /_vercel/insights/script.js.
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

// Searched places (lat, lng, name, place) are in the home page URL. Never send
// them: keep only the species or county code.
window.va("beforeSend", (event) => {
  const url = new URL(event.url);
  const code = url.searchParams.get("code");
  url.search = code ? new URLSearchParams({ code }).toString() : "";
  return { ...event, url: url.toString() };
});
