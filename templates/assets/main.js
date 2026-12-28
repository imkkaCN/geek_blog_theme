(function () {
  var root = document.documentElement;
  var KEY = "geek-blog-color-scheme";

  function apply(scheme) {
    root.setAttribute("data-theme", scheme);
    root.setAttribute("data-color-scheme", scheme === "system" ? "auto" : scheme);
    root.classList.remove("color-scheme-auto", "color-scheme-dark", "color-scheme-light", "dark", "light");
    root.classList.add("color-scheme-" + (scheme === "system" ? "auto" : scheme));
    if (scheme === "dark" || scheme === "light") root.classList.add(scheme);
  }
  function resolved() {
    var s = root.getAttribute("data-theme") || "system";
    if (s === "dark" || s === "light") return s;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* script is at end of body: DOM above is parsed, init now instead of
     waiting for DOMContentLoaded (plugin scripts can delay it) */
  function init() {
    /* theme toggle */
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = resolved() === "dark" ? "light" : "dark";
        try { localStorage.setItem(KEY, next); } catch (e) {}
        apply(next);
      });
    });

    /* drawer */
    var openBtn = document.querySelector("[data-drawer-open]");
    if (openBtn) openBtn.addEventListener("click", function () {
      document.body.classList.add("drawer-open");
    });
    document.querySelectorAll("[data-drawer-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        document.body.classList.remove("drawer-open");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.body.classList.remove("drawer-open");
        document.querySelectorAll(".nav-item.open").forEach(function (n) { n.classList.remove("open"); });
      }
    });

    /* drawer submenus: collapsed by default, tap to expand */
    document.querySelectorAll("[data-drawer-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".drawer-item");
        var open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    /* drawer parent link with href="#" toggles instead of navigating */
    document.querySelectorAll(".drawer-row > a").forEach(function (a) {
      if (a.getAttribute("href") === "#") {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          var item = a.closest(".drawer-item");
          var open = item.classList.toggle("open");
          var btn = item.querySelector("[data-drawer-toggle]");
          if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
        });
      }
    });

    /* desktop dropdown: click toggles (touch), hover handled by CSS */
    document.querySelectorAll(".nav-item.has-sub > .nav-link").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (a.getAttribute("href") === "#") {
          e.preventDefault();
          var item = a.closest(".nav-item");
          var was = item.classList.contains("open");
          document.querySelectorAll(".nav-item.open").forEach(function (n) { n.classList.remove("open"); });
          if (!was) item.classList.add("open");
        }
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item")) {
        document.querySelectorAll(".nav-item.open").forEach(function (n) { n.classList.remove("open"); });
      }
    });

    /* active nav state */
    var path = location.pathname.replace(/\/$/, "") || "/";
    document.querySelectorAll("[data-nav-href]").forEach(function (a) {
      var href = (a.getAttribute("data-nav-href") || "").trim();
      /* parent menus use href="#": never active by themselves, only via a child */
      if (!href || href.charAt(0) === "#") return;
      try {
        var u = new URL(href, location.origin);
        if (u.origin !== location.origin) return;
        href = u.pathname;
      } catch (e) { /* keep raw */ }
      href = ("/" + href.replace(/^\/+/, "")).replace(/\/$/, "") || "/";
      if (href === path || (href !== "/" && path.indexOf(href + "/") === 0)) {
        a.classList.add("active");
        var item = a.closest(".nav-item");
        if (item) item.querySelector(".nav-link").classList.add("active");
        var dItem = a.closest(".drawer-item");
        if (dItem && a.closest(".drawer-sub")) dItem.classList.add("open");
      }
    });

    /* search */
    document.querySelectorAll("[data-search-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.SearchWidget && typeof window.SearchWidget.open === "function") {
          window.SearchWidget.open();
        }
      });
    });

    /* back to top */
    var backTop = document.querySelector("[data-back-top]");
    if (backTop) {
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* reading progress + back-top visibility */
    var progress = document.querySelector("[data-reading-progress]");
    var prose = document.querySelector("[data-prose]");
    function onScroll() {
      var y = window.scrollY || 0;
      if (backTop) backTop.classList.toggle("show", y > 600);
      if (progress) {
        if (!prose) { progress.style.width = "0"; return; }
        var rect = prose.getBoundingClientRect();
        var total = prose.offsetHeight - window.innerHeight + 200;
        var done = Math.min(Math.max(-rect.top + 120, 0), Math.max(total, 1));
        progress.style.width = (total > 0 ? (done / total) * 100 : 0) + "%";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* copy link */
    document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var done = function () {
          var old = btn.textContent;
          btn.textContent = "已复制";
          setTimeout(function () { btn.textContent = old; }, 1600);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done);
        else done();
      });
    });

    if (prose) {
      /* strip pasted inline colors: imported articles carry
         color:rgba(0,0,0,.85)!important on th/td/blockquote etc., which
         external CSS cannot override — remove color-ish inline declarations
         so every element follows the theme (links/tokens keep CSS colors) */
      var stripProps = ["color", "background", "background-color",
        "border-color", "border-top-color", "border-right-color",
        "border-bottom-color", "border-left-color", "outline-color",
        "-webkit-text-fill-color", "text-decoration-color", "caret-color"];
      prose.querySelectorAll("*").forEach(function (el) {
        if (el.style && el.getAttribute("style")) {
          stripProps.forEach(function (p) { el.style.removeProperty(p); });
          if (!el.getAttribute("style").trim()) el.removeAttribute("style");
        }
        if (el.hasAttribute && el.hasAttribute("color")) el.removeAttribute("color");
        if (el.hasAttribute && el.hasAttribute("bgcolor")) el.removeAttribute("bgcolor");
      });

      /* word count */
      var wc = document.querySelector("[data-word-count]");
      if (wc) {
        var text = (prose.textContent || "").replace(/\s+/g, "");
        var mins = Math.max(1, Math.round(text.length / 400));
        wc.textContent = text.length + " 字 · 约 " + mins + " 分钟";
      }

      /* heading anchors + ids */
      var headings = prose.querySelectorAll("h2, h3");
      headings.forEach(function (h, i) {
        if (!h.id) {
          var slug = (h.textContent || "").trim().toLowerCase()
            .replace(/[^\w\u4e00-\u9fa5]+/g, "-").replace(/^-+|-+$/g, "");
          h.id = slug || ("section-" + i);
        }
        if (prose.getAttribute("data-heading-anchor") !== "false") {
          var a = document.createElement("a");
          a.className = "heading-anchor";
          a.href = "#" + h.id;
          a.textContent = "#";
          a.setAttribute("aria-label", "链接到本节");
          h.appendChild(a);
        }
      });

      /* theme code highlight (no Shiki plugin): unwrap shiki-code, tokenize */
      prose.querySelectorAll("shiki-code").forEach(function (el) {
        var parent = el.parentNode;
        while (el.firstChild) parent.insertBefore(el.firstChild, el);
        parent.removeChild(el);
      });
      (function highlight() {
        function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
        var kw = "public|private|protected|static|final|class|interface|enum|extends|implements|new|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|throws|void|int|long|double|float|boolean|char|byte|short|var|let|const|function|async|await|import|from|export|default|package|this|super|null|true|false|undefined|def|print|echo|sudo|apt|systemctl|docker|kubectl|npm|yarn|pnpm|git|curl|wget|ssh|scp|chmod|chown|mkdir|rm|cp|mv|cat|grep|sed|awk|export|source|then|fi|done|in|of|typeof|instanceof";
        prose.querySelectorAll("pre code").forEach(function (code) {
          if (code.dataset.gbHl) return; code.dataset.gbHl = "1";
          var lang = (code.className.match(/language-([\w-]+)/) || [])[1] || "";
          var text = code.textContent;
          var hashComment = /^(bash|sh|shell|zsh|yaml|yml|python|py|ini|toml|dockerfile|conf)$/i.test(lang);
          var re = new RegExp(
            "(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*" + (hashComment ? "|#[^\\n]*" : "") + ")" +
            '|("(?:\\.|[^"\\\\])*"|\'(?:\\.|[^\'\\\\])*\'|`(?:\\.|[^`\\\\])*`)' +
            "|(@[A-Za-z_]\\w*)" +
            "|(\\$\\{?[A-Za-z_]\\w*\\}?|--?[A-Za-z][\\w-]*)" +
            "|\\b(0x[0-9a-fA-F]+|\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?[fFdDlL]?)\\b" +
            "|\\b(" + kw + ")\\b" +
            "|\\b([A-Z][A-Za-z0-9_$]*)\\b" +
            "|([A-Za-z_$][\\w$]*)(?=\\s*\\()" +
            "|\\.( [A-Za-z_$][\\w$]*)".replace(" ", "") +
            "|(=>|===|!==|==|!=|<=|>=|&&|\\|\\||\\+\\+|--|[-+*/%=<>!&|^~?:]+)", "g");
          var out = "", last = 0, m;
          while ((m = re.exec(text))) {
            out += esc(text.slice(last, m.index));
            var cls = m[1] ? "tok-com" : m[2] ? "tok-str" : m[3] ? "tok-ann" : m[4] ? "tok-var" : m[5] ? "tok-num" : m[6] ? "tok-kw" : m[7] ? "tok-type" : m[8] ? "tok-fn" : m[9] ? "tok-prop" : "tok-op";
            var colors={"tok-kw":"#ff7b72","tok-str":"#a5d6a7","tok-num":"#ffb86b","tok-com":"#8b949e","tok-ann":"#f2cc60","tok-fn":"#79c0ff","tok-type":"#ffa657","tok-prop":"#7ee787","tok-var":"#d2a8ff","tok-op":"#ff9ecb"};
            out += '<span class="' + cls + '" style="color:' + colors[cls] + ';-webkit-text-fill-color:' + colors[cls] + '">' + esc(m[0]) + "</span>";
            last = m.index + m[0].length;
            if (m[0].length === 0) re.lastIndex++;
          }
          out += esc(text.slice(last));
          code.innerHTML = out;
          if (lang) code.closest("pre").dataset.lang = lang;
        });
      })();

      /* code copy */
      if (prose.getAttribute("data-code-copy") !== "false") {
        prose.querySelectorAll("pre").forEach(function (pre) {
          var wrap = document.createElement("div");
          wrap.className = "code-wrap";
          pre.parentNode.insertBefore(wrap, pre);
          wrap.appendChild(pre);
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "code-copy";
          btn.textContent = "复制";
          btn.addEventListener("click", function () {
            var code = pre.querySelector("code");
            var txt = code ? code.textContent : pre.textContent;
            var done = function () {
              btn.textContent = "已复制";
              setTimeout(function () { btn.textContent = "复制"; }, 1600);
            };
            if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done);
            else done();
          });
          wrap.appendChild(btn);
        });
      }

      /* TOC build + scrollspy */
      var toc = document.querySelector("[data-toc]");
      var tocList = document.querySelector("[data-toc-list]");
      if (toc && tocList) {
        if (!headings.length) {
          toc.style.display = "none";
          var layout = document.querySelector(".post-layout");
          if (layout) layout.classList.remove("has-toc");
        } else {
          headings.forEach(function (h) {
            var a = document.createElement("a");
            a.href = "#" + h.id;
            a.textContent = (h.textContent || "").replace(/#$/, "").trim();
            a.className = "toc-link" + (h.tagName === "H3" ? " lv3" : "");
            a.setAttribute("data-toc-target", h.id);
            tocList.appendChild(a);
          });
          var links = tocList.querySelectorAll(".toc-link");
          var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                links.forEach(function (l) {
                  l.classList.toggle("active", l.getAttribute("data-toc-target") === en.target.id);
                });
              }
            });
          }, { rootMargin: "-80px 0px -70% 0px" });
          headings.forEach(function (h) { spy.observe(h); });
          var toggle = toc.querySelector("[data-toc-toggle]");
          function setTocCollapsed(collapsed) {
            toc.classList.toggle("collapsed", collapsed);
            if (toggle) toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
          }
          if (toggle) toggle.addEventListener("click", function () {
            setTocCollapsed(!toc.classList.contains("collapsed"));
          });
          if (window.innerWidth <= 1024) setTocCollapsed(true);
          /* mobile floating TOC: tap item / outside / Esc to close */
          links.forEach(function (l) {
            l.addEventListener("click", function () {
              if (window.innerWidth <= 768) setTocCollapsed(true);
            });
          });
          document.addEventListener("click", function (e) {
            if (window.innerWidth <= 768 && !toc.contains(e.target)) setTocCollapsed(true);
          });
          document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && window.innerWidth <= 768) setTocCollapsed(true);
          });
        }
      }
    }

    /* footer service status (native render: theme text, colored dot) */
    var footStatus = document.querySelector("[data-foot-status]");
    if (footStatus) {
      var statusApi = footStatus.getAttribute("data-status-api");
      var statusDot = footStatus.querySelector("[data-status-dot]");
      var statusLabel = footStatus.querySelector("[data-status-label]");
      if (statusApi && statusDot && statusLabel && window.fetch) {
        fetch(statusApi, { credentials: "omit" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (!data) return;
            var overall = String(data.overall || "unknown").toLowerCase();
            var cls = overall === "up" ? "is-up"
              : overall === "down" ? "is-down"
              : (overall === "partial" || overall === "degraded") ? "is-partial" : "";
            statusDot.className = "foot-status-dot" + (cls ? " " + cls : "");
            if (data.label) statusLabel.textContent = data.label;
          })
          .catch(function () { /* keep grey dot + fallback label */ });
      }
    }

    /* topbar user menu */
    var userMenu = document.querySelector("[data-user-menu]");
    if (userMenu) {
      var userBtn = userMenu.querySelector("[data-user-menu-btn]");
      userBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = userMenu.classList.toggle("open");
        userBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!userMenu.contains(e.target)) {
          userMenu.classList.remove("open");
          userBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          userMenu.classList.remove("open");
          userBtn.setAttribute("aria-expanded", "false");
        }
      });
      /* current user (avatar/nickname synced from auth via SSO binding) */
      fetch("/apis/uc.api.halo.run/v1alpha1/users/-", { credentials: "same-origin" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (u) {
          if (!u) return;
          var spec = u.spec || u.user?.spec || {};
          var name = spec.displayName || u.displayName || "";
          var avatar = spec.avatar || u.avatar || "";
          var handle = spec.email || (u.metadata && u.metadata.name) || "";
          if (name) {
            userMenu.querySelector("[data-user-name]").textContent = name;
            userMenu.querySelectorAll("[data-user-fallback]").forEach(function (el) {
              el.textContent = name.slice(0, 1);
            });
          }
          if (handle) userMenu.querySelector("[data-user-handle]").textContent = handle;
          if (avatar) {
            userMenu.querySelectorAll("[data-user-avatar]").forEach(function (img) {
              img.src = avatar;
              img.hidden = false;
            });
            userMenu.querySelectorAll("[data-user-fallback]").forEach(function (el) { el.hidden = true; });
          }
        })
        .catch(function () {});
    }

    /* hitokoto */
    document.querySelectorAll("[data-hitokoto]").forEach(function (el) {
      var api = el.getAttribute("data-api");
      var fallback = el.getAttribute("data-fallback") || "";
      if (!api) return;
      var ctrl = ("AbortController" in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
      fetch(api, ctrl ? { signal: ctrl.signal } : {})
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (t) {
          if (timer) clearTimeout(timer);
          var text = (t || "").trim();
          try { var j = JSON.parse(text); text = (j.hitokoto || j.text || "").trim(); } catch (e) {}
          if (text) el.textContent = "「" + text + "」";
          else if (fallback) el.textContent = "「" + fallback + "」";
        })
        .catch(function () { if (fallback) el.textContent = "「" + fallback + "」"; });
    });


    /* about page: GitHub contribution calendar (only when username configured) */
    document.querySelectorAll("[data-github-calendar]").forEach(function (box) {
      var user = (box.getAttribute("data-github-user") || "").trim();
      if (!user || !window.fetch) return;
      var status = box.querySelector("[data-github-status]");
      var scroll = box.querySelector("[data-github-scroll]");
      var grid = box.querySelector("[data-github-grid]");
      var foot = box.querySelector("[data-github-foot]");
      var totalEl = box.querySelector("[data-github-total]");
      var section = box.closest(".about-github-sec");
      function fail() { if (section) section.hidden = true; }
      var ctrl = ("AbortController" in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
      fetch("https://github-contributions-api.jogruber.de/v4/" +
            encodeURIComponent(user) + "?y=last",
            ctrl ? { signal: ctrl.signal, credentials: "omit" } : { credentials: "omit" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (data) {
          if (timer) clearTimeout(timer);
          var days = (data && data.contributions) || [];
          if (!days.length) { fail(); return; }
          var first = new Date(days[0].date + "T00:00:00");
          var pad = isNaN(first) ? 0 : first.getDay();
          var html = "";
          for (var i = 0; i < pad; i++) html += '<i style="visibility:hidden"></i>';
          days.forEach(function (d) {
            var lv = Math.max(0, Math.min(4, d.level || 0));
            html += '<i class="lv' + lv + '" title="' + d.date + " · " +
                    (d.count || 0) + ' 次贡献"></i>';
          });
          grid.innerHTML = html;
          var total = data.total && data.total.lastYear;
          if (totalEl) totalEl.textContent = (typeof total === "number")
            ? "近一年 " + total + " 次贡献" : "";
          if (status) status.hidden = true;
          if (scroll) { scroll.hidden = false; scroll.scrollLeft = scroll.scrollWidth; }
          if (foot) foot.hidden = false;
        })
        .catch(function () { if (timer) clearTimeout(timer); fail(); });
    });



    /* footer menu: more expand */
    document.querySelectorAll("[data-foot-more]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var grid = btn.closest(".foot-site-grid");
        var open = grid.classList.toggle("expanded");
        btn.textContent = open ? "收起" : "更多";
      });
    });

    /* card reveal */
    if (root.classList.contains("anim") && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.06 });
      document.querySelectorAll(".card, .feed-item, .moment-card, .cat-card, .link-card")
        .forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
    }
  }
  init();
})();
