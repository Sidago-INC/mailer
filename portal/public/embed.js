/* Michael Mail portal embed. Renders an auto-resizing iframe for a client connect
 * page or a shared report from data-michaelmail-connect="TOKEN" or
 * data-michaelmail-report="TOKEN", on a div or on this script tag itself.
 * The page always runs on the portal's own origin, so the host page's CSS
 * and scripts cannot break it and no visitor data flows through the host page. */
(function () {
  "use strict";
  if (window.__michaelmailPortalLoaded) return;
  window.__michaelmailPortalLoaded = true;

  var script = document.currentScript;
  var base = "";
  if (script && script.src) {
    var a = document.createElement("a");
    a.href = script.src;
    base = a.protocol + "//" + a.host;
  }

  // Bearer-token pages: the token is the whole authorisation, so a report framed on a public site is public.
  var pages = {
    connect: { attr: "data-michaelmail-connect", path: "/connect/", title: "Connect your mailbox" },
    report: { attr: "data-michaelmail-report", path: "/r/", title: "Report" }
  };

  function makeFrame(token, kind) {
    var page = pages[kind];
    var f = document.createElement("iframe");
    f.src = base + page.path + encodeURIComponent(token) + "?embed=1";
    f.setAttribute("data-michaelmail-frame", kind);
    f.setAttribute("title", page.title);
    f.style.width = "100%";
    f.style.border = "0";
    f.style.display = "block";
    f.style.minHeight = "320px";
    f.style.background = "transparent";
    f.setAttribute("allowtransparency", "true");
    f.loading = "lazy";
    return f;
  }

  function mount() {
    for (var kind in pages) {
      if (!pages.hasOwnProperty(kind)) continue;
      var found = document.querySelectorAll("[" + pages[kind].attr + "]");
      for (var j = 0; j < found.length; j++) {
        var node = found[j];
        if (node.getAttribute("data-michaelmail-mounted")) continue;
        var token = node.getAttribute(pages[kind].attr);
        if (!token) continue;
        node.setAttribute("data-michaelmail-mounted", "1");
        var frame = makeFrame(token, kind);
        // A script tag renders nothing itself, so its frame goes right after it.
        if (node.tagName === "SCRIPT") {
          node.parentNode && node.parentNode.insertBefore(frame, node.nextSibling);
        } else {
          node.appendChild(frame);
        }
      }
    }
  }

  window.addEventListener("message", function (e) {
    if (base && e.origin !== base) return;
    var d = e.data;
    if (!d || typeof d !== "object") return;
    // The connect page names its own messages (portal/src/connectEmbed.ts); a report posts michaelmail:resize with page.
    if (d.type === "michaelmail:connect:resize") d = { type: "michaelmail:resize", page: "connect", height: d.height };
    if (d.type === "michaelmail:connect:connected") {
      try {
        document.dispatchEvent(new CustomEvent("michaelmail:connected", { detail: { connected: d.connected | 0 } }));
      } catch (err) {}
      return;
    }
    if (d.type === "michaelmail:connect:importing") {
      try {
        document.dispatchEvent(new CustomEvent("michaelmail:importing", { detail: { mailboxes: d.mailboxes | 0, connected: d.connected | 0 } }));
      } catch (err) {}
      return;
    }
    if (d.type === "michaelmail:resize" && d.page && pages.hasOwnProperty(d.page)) {
      var frames = document.querySelectorAll('iframe[data-michaelmail-frame="' + d.page + '"]');
      for (var i = 0; i < frames.length; i++) {
        if (e.source && frames[i].contentWindow !== e.source) continue;
        frames[i].style.height = Math.max(120, d.height | 0) + "px";
      }
    }
  });

  window.MichaelMailPortal = { scan: mount };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
