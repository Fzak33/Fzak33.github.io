(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // Original pixel icons (simple shapes, not game sprites).
  var ICONS = {
    dot: '<svg viewBox="0 0 8 8" aria-hidden="true"><rect x="2" y="2" width="4" height="4" fill="#FFCC00"/></svg>',
    pellet: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z" fill="#FFF7D6"/></svg>',
    cherry: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0h3v1H7v1H6v2H5V2H4V1h1z" fill="#16A34A"/><path d="M1 4h3v1h1v3H4v1H1V8H0V5h1zM6 5h3v1h1v3H9v1H6V9H5V6h1z" fill="#DC2626"/></svg>',
    ghost: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 0h4v1h1v1h1v8H8V9H7v1H6V9H4v1H3V9H2v1H1V2h1V1h1z" fill="#F4B9B0"/><path d="M3 3h2v2H3zM6 3h2v2H6z" fill="#000"/></svg>'
  };

  // ---------- Start screen ----------
  $("hud-name").textContent = D.shortName;
  $("hud-label").textContent = D.hud.label;
  $("hud-score").textContent = D.hud.value;
  document.querySelector(".hud").setAttribute("aria-label", "Player one: " + D.shortName + ". " + D.hud.label.toLowerCase() + ": " + D.hud.value.toLowerCase());
  var photo = $("hero-photo");
  photo.src = D.photo.src;
  photo.alt = D.photo.alt;
  $("hero-name").textContent = D.name;
  $("hero-role").textContent = D.role;
  $("hero-loc").textContent = D.location;

  // ---------- Player stats ----------
  D.about.forEach(function (p) { $("about").appendChild(el("p", { text: p })); });
  D.stats.forEach(function (s) {
    $("stat-list").appendChild(el("li", { "class": "stat" }, [
      el("span", { "class": "stat-value", text: String(s.value) }),
      el("span", { "class": "stat-label", text: s.label })
    ]));
  });

  // ---------- Levels ----------
  D.projects.forEach(function (p, i) {
    var num = String(i + 1).padStart(2, "0");
    var first = p.images[0];
    var main = el("img", {
      src: first.src, alt: first.alt, width: first.width, height: first.height,
      loading: "lazy", decoding: "async"
    });
    var phone = el("div", { "class": "phone" }, [main]);

    var thumbs = el("div", { "class": "thumbs", role: "group", "aria-label": p.name + " screenshots" });
    if (p.images.length > 1) {
      p.images.forEach(function (img, k) {
        var b = el("button", { type: "button", "class": "thumb", "aria-label": "Show screenshot " + (k + 1) + ": " + img.alt, "aria-pressed": k === 0 ? "true" : "false" }, [
          el("img", { src: img.src, alt: "", width: img.width, height: img.height, loading: "lazy", decoding: "async" })
        ]);
        b.addEventListener("click", function () {
          main.src = img.src; main.alt = img.alt;
          thumbs.querySelectorAll(".thumb").forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
        });
        thumbs.appendChild(b);
      });
    }

    var chips = el("ul", { "class": "chips", "aria-label": "Tech stack" });
    p.tech.forEach(function (t) { chips.appendChild(el("li", { "class": "chip", text: t })); });

    var hl = el("ul", { "class": "highlights" });
    p.highlights.forEach(function (h) { hl.appendChild(el("li", { text: h })); });

    var actions = el("div", { "class": "actions" });
    if (p.links.play) actions.appendChild(el("a", { "class": "btn", href: p.links.play, target: "_blank", rel: "noopener", "aria-label": "Play: open " + p.name + " on Google Play" , html: 'PLAY <span aria-hidden="true">▶</span>' }));
    if (p.links.appStore) actions.appendChild(el("a", { "class": "btn", href: p.links.appStore, target: "_blank", rel: "noopener", "aria-label": "Open " + p.name + " on the App Store", text: "APP STORE" }));
    if (p.links.source) actions.appendChild(el("a", { "class": "btn btn-ghost", href: p.links.source, target: "_blank", rel: "noopener", "aria-label": "Source code of " + p.name + " on GitHub", text: "SOURCE" }));

    var card = el("article", { "class": "card level", "aria-labelledby": "lvl-" + num }, [
      el("div", { "class": "level-media" }, [phone, thumbs]),
      el("div", { "class": "level-body" }, [
        el("p", { "class": "level-num", text: "LEVEL " + num }),
        el("h3", { id: "lvl-" + num, text: p.name }),
        el("p", { "class": "level-sum", text: p.summary }),
        hl, chips, actions
      ])
    ]);
    $("level-list").appendChild(card);
  });

  // ---------- Power-ups ----------
  D.skills.forEach(function (g) {
    var list = el("ul", { "class": "chips" });
    g.items.forEach(function (s) { list.appendChild(el("li", { "class": "chip", text: s })); });
    $("skill-list").appendChild(el("div", { "class": "card powerup" }, [
      el("h3", { html: '<span class="px">' + (ICONS[g.icon] || ICONS.dot) + "</span>" }, []),
      list
    ]));
    var h = $("skill-list").lastChild.querySelector("h3");
    h.appendChild(document.createTextNode(g.group.toUpperCase()));
  });

  // ---------- High scores ----------
  function scoreRow(x) {
    var pts = null;
    if (x.points && x.points.length) {
      pts = el("ul", { "class": "score-points" });
      x.points.forEach(function (p) { pts.appendChild(el("li", { text: p })); });
    }
    return el("li", { "class": "score" }, [
      el("p", { "class": "score-date", text: x.date }),
      el("p", { "class": "score-role" }, [
        el("strong", { text: x.role }),
        document.createTextNode(" · " + x.company)
      ]),
      pts
    ]);
  }
  D.experience.forEach(function (x) { $("exp-list").appendChild(scoreRow(x)); });
  D.education.forEach(function (x) { $("edu-list").appendChild(scoreRow(x)); });

  // ---------- Insert coin ----------
  var c = D.contact;
  [
    { href: "mailto:" + c.email, text: "EMAIL", label: "Email " + c.email, sub: c.email },
    { href: c.github, text: "GITHUB", label: "GitHub profile", sub: c.github.replace("https://", ""), ext: true },
    { href: c.linkedin, text: "LINKEDIN", label: "LinkedIn profile", sub: c.linkedin.replace("https://www.", ""), ext: true },
    { href: c.cv, text: "DOWNLOAD CV", label: "Download CV (PDF)", sub: "PDF · 1 page", download: true, primary: true }
  ].forEach(function (l) {
    var a = el("a", { "class": "coin" + (l.primary ? " coin-primary" : ""), href: l.href, "aria-label": l.label }, [
      el("span", { "class": "coin-title", text: l.text }),
      el("span", { "class": "coin-sub", text: l.sub })
    ]);
    if (l.ext) { a.target = "_blank"; a.rel = "noopener"; }
    if (l.download) a.setAttribute("download", "Faris-Zakarneh-CV.pdf");
    $("coin-links").appendChild(a);
  });

  $("year").textContent = new Date().getFullYear();

  // ---------- Active nav item ----------
  var navLinks = document.querySelectorAll(".nav a");
  var map = { start: "start", stats: "start", levels: "levels", skills: "skills", score: "score", coin: "coin" };
  function setActive(id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute("data-nav") === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  setActive("start");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(map[e.target.id]); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = $(id); if (s) io.observe(s); });

    // Pac-Man-style shape eats each dot divider once.
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      var dio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("eat"); dio.unobserve(e.target); }
        });
      }, { threshold: 1 });
      document.querySelectorAll(".dots").forEach(function (d) { dio.observe(d); });
    }
  }
})();
