/* Applies config.js values everywhere + UI behaviour */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var STATIC_BRAND = "Business Class Travel";

  function q(s, r) { return (r || document).querySelectorAll(s); }

  var links = {
    tel: "tel:" + (C.phoneTel || ""),
    mail: "mailto:" + (C.email || ""),
    affiliate: C.affiliateLink || "#",
    facebook: (C.social || {}).facebook,
    instagram: (C.social || {}).instagram,
    x: (C.social || {}).x,
    linkedin: (C.social || {}).linkedin,
    youtube: (C.social || {}).youtube
  };
  var texts = {
    company: C.company, tagline: C.tagline, phone: C.phoneDisplay,
    email: C.email, address: C.address, hours: C.hours, year: C.year
  };

  q("[data-cfg]").forEach(function (el) {
    var v = texts[el.getAttribute("data-cfg")];
    if (v !== undefined && v !== "") el.textContent = v;
  });
  q("[data-cfg-href]").forEach(function (el) {
    var k = el.getAttribute("data-cfg-href");
    var v = links[k];
    if (!v) { if (k in links) el.style.display = "none"; return; }
    el.setAttribute("href", v);
    if (/^https?:/.test(v)) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener nofollow sponsored"); }
    if (k !== "affiliate") el.setAttribute("rel", "noopener");
  });
  q("[data-cfg-logo]").forEach(function (el) {
    if (C.logoImage) el.setAttribute("src", C.logoImage);
    el.setAttribute("alt", (C.company || "") + " logo");
  });
  q("[data-cfg-key]").forEach(function (el) { el.value = C.web3formsKey || ""; });

  // Brand in <title> and meta tags
  if (C.company && C.company !== STATIC_BRAND) {
    document.title = document.title.split(STATIC_BRAND).join(C.company);
    q("meta[content]").forEach(function (m) {
      var c = m.getAttribute("content");
      if (c && c.indexOf(STATIC_BRAND) > -1) m.setAttribute("content", c.split(STATIC_BRAND).join(C.company));
    });
    q("[data-brand-text]").forEach(function (el) {
      el.innerHTML = el.innerHTML.split(STATIC_BRAND).join(C.company);
    });
  }

  // Organization JSON-LD
  var ld = document.getElementById("ld-org");
  if (ld) {
    try {
      var o = JSON.parse(ld.textContent);
      o.name = C.company || o.name;
      o.telephone = C.phoneTel || o.telephone;
      o.email = C.email || o.email;
      if (o.address) o.address.streetAddress = C.address || o.address.streetAddress;
      o.sameAs = Object.keys(C.social || {}).map(function (k) { return C.social[k]; }).filter(Boolean);
      ld.textContent = JSON.stringify(o);
    } catch (e) {}
  }

  // Mobile menu
  var burger = document.getElementById("burger");
  var nav = document.getElementById("mainnav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  q(".has-sub > a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (window.innerWidth <= 980) {
        var li = a.parentNode;
        if (!li.classList.contains("sub-open")) { e.preventDefault(); li.classList.add("sub-open"); }
      }
    });
  });

  // Header shadow on scroll
  var hdr = document.getElementById("site-header");
  function onScroll() { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Forms -> Web3Forms
  q("form.w3form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.querySelector(".form-msg");
      var btn = form.querySelector("button[type=submit]");
      var data = new FormData(form);
      data.set("access_key", C.web3formsKey || "");
      data.set("from_name", C.company || "Website");
      if (btn) { btn.disabled = true; btn.dataset.t = btn.textContent; btn.textContent = "Sending..."; }
      fetch(C.web3formsEndpoint || "https://api.web3forms.com/submit", { method: "POST", body: data })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.success) { window.location.href = "thank-you.html"; }
          else { if (msg) { msg.className = "form-msg err"; msg.textContent = "Could not send: " + (j.message || "please call us instead."); } }
        })
        .catch(function () { if (msg) { msg.className = "form-msg err"; msg.textContent = "Network error. Please call or email us."; } })
        .finally(function () { if (btn) { btn.disabled = false; btn.textContent = btn.dataset.t; } });
    });
  });

  // Hero trip type toggle
  q("[name=trip]").forEach(function (r) {
    r.addEventListener("change", function () {
      var ret = document.getElementById("ret-wrap");
      if (ret) ret.style.display = (r.value === "One way" && r.checked) ? "none" : "";
    });
  });

  // Cookie consent
  var cb = document.getElementById("cookie-banner");
  function getC(){ try { return localStorage.getItem("cookie_consent"); } catch(e){ return null; } }
  function setC(v){ try { localStorage.setItem("cookie_consent", v); } catch(e){}
    window.cookieConsent = v; document.dispatchEvent(new CustomEvent("cookieconsent", {detail: v}));
    if (cb) cb.hidden = true; }
  window.cookieConsent = getC();
  if (cb && !getC()) cb.hidden = false;
  var acc = document.getElementById("cookie-accept"), rej = document.getElementById("cookie-reject");
  if (acc) acc.addEventListener("click", function(){ setC("accepted"); });
  if (rej) rej.addEventListener("click", function(){ setC("rejected"); });
})();
