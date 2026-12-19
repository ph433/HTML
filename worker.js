import countdown from "./countdown.html";
import tracker from "./Claude_Minecraft_Theme.html";

export default {
  fetch(request) {
    const path = new URL(request.url).pathname;
    const isCountdown = path === "/countdown.html" || path === "/countdown";
    if (!isCountdown && path !== "/" && path !== "/index.html") {
      return new Response(null, { status: 404 });
    }
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const html = isCountdown ? countdown : tracker;
    return new Response(request.method === "HEAD" ? null : html, {
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
};
