/* Microsoft Clarity loader for aah.monster, project zu3s9a1jao.
 *
 * Runs on aah.monster and nowhere else. Preview deployments, localhost,
 * 127.0.0.1, staging hosts and any subdomain return before the tag is created,
 * so no session is recorded outside production.
 */
(function () {
  "use strict";

  if (window.location.hostname !== "aah.monster") return;

  var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
  if (dnt === "1" || dnt === "yes") return;
  if (navigator.globalPrivacyControl === true) return;

  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () {
      (c[a].q = c[a].q || []).push(arguments);
    };
    t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", "zu3s9a1jao");
})();
