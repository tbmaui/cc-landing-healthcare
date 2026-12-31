(function () {
  var root = document.getElementById("cc-html-healthcare");
  if (!root) return;
  var btn = root.querySelector('[aria-controls="mobile-navigation"]');
  var nav = root.querySelector("#mobile-navigation");
  if (btn && nav) {
    var setOpen = function (open) {
      if (open) nav.removeAttribute("hidden"); else nav.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      var c = btn.querySelector(".cc-icon-close"), o = btn.querySelector(".cc-icon-open");
      if (c) c.classList.toggle("hidden", !open);
      if (o) o.classList.toggle("hidden", open);
    };
    setOpen(false);
    btn.addEventListener("click", function () { setOpen(nav.hasAttribute("hidden")); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
  }
  var faqBtn = root.querySelector("[data-cc-faq-toggle]");
  if (faqBtn) {
    var total = faqBtn.getAttribute("data-cc-faq-toggle"), showing = false;
    var textNode = Array.prototype.find.call(faqBtn.childNodes, function (n) { return n.nodeType === 3; });
    var icon = faqBtn.querySelector("svg");
    faqBtn.addEventListener("click", function () {
      showing = !showing;
      root.querySelectorAll("[data-cc-faq-extra]").forEach(function (d) { if (showing) d.removeAttribute("hidden"); else d.setAttribute("hidden", ""); });
      if (textNode) textNode.nodeValue = showing ? "Show fewer questions" : "View all " + total + " questions";
      if (icon) icon.classList.toggle("rotate-180", showing);
    });
  }
  var videoSrc = "https://www.youtube-nocookie.com/embed/0aHxbvanwPg?autoplay=1&rel=0";
  var play = root.querySelector('button[aria-label^="Play CAS-i"]');
  if (play && videoSrc) {
    play.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.title = play.getAttribute("aria-label").replace("Play ", "");
      f.src = videoSrc;
      f.className = "h-full w-full border-0";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      play.replaceWith(f);
    });
  }
  var target = root.querySelector("#hubspot-quote-form");
  if (target) {
    var status = target.parentNode.querySelector('[role="status"]');
    var fail = function () { if (status) status.textContent = "The quote form couldn\u2019t load. Please use our quote and pricing page instead."; };
    var show = function () {
      if (!window.hbspt) { fail(); return; }
      try {
        window.hbspt.forms.create({ portalId: "2446402", formId: "4ed46381-c1f2-461e-8394-fbe9bfd3273a", region: "na2", target: "#hubspot-quote-form",
          onFormReady: function () { if (status) status.remove(); } });
      } catch (e) { fail(); }
    };
    if (window.hbspt) show();
    else {
      var s = document.createElement("script");
      s.src = "https://js-na2.hsforms.net/forms/embed/v2.js"; s.async = true; s.charset = "utf-8";
      s.onload = show; s.onerror = fail;
      document.body.appendChild(s);
    }
  }
})();
