// Shared interactions for the notebook: identity, theme, field-note index and article reader.
(function () {
  "use strict";

  var S = window.SITE || {};
  var A = Array.isArray(window.ARTICLES) ? window.ARTICLES : [];
  var root = document.documentElement;
  // Appearance switching is a standalone control initialized in each HTML page.

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function formatDate(iso, longMonth) {
    if (!iso) return "";
    var date = new Date(iso + "T00:00:00Z");
    if (isNaN(date.getTime())) return String(iso);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: longMonth ? "long" : "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  // Personal details, links and year come from site-config.js.
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var key = el.getAttribute("data-site");
    if (typeof S[key] === "string") el.textContent = S[key];
  });
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    var href = S.links && S.links[key];
    if (href) el.setAttribute("href", href);
  });
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  var about = document.getElementById("about-text");
  if (about && Array.isArray(S.about)) {
    about.replaceChildren.apply(about, S.about.map(function (text) {
      var p = document.createElement("p");
      p.textContent = text;
      return p;
    }));
  }

  var deskList = document.getElementById("desk-list");
  if (deskList && Array.isArray(S.desk)) {
    S.desk.forEach(function (item, index) {
      var li = document.createElement("li");
      var num = document.createElement("span");
      num.className = "desk-num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = String(index + 1).padStart(2, "0");
      var copy = document.createElement("div");
      var label = document.createElement("span");
      label.className = "desk-label";
      label.textContent = item.label;
      var text = document.createElement("p");
      text.textContent = item.text;
      copy.append(label, text);
      li.append(num, copy);
      deskList.appendChild(li);
    });
  }

  // The field notes index.
  var grid = document.getElementById("notes-grid");
  if (grid) {
    var search = document.getElementById("note-search");
    var tagBox = document.getElementById("tags");
    var status = document.getElementById("notes-status");

    var renderEmpty = function (filtered) {
      grid.innerHTML =
        '<div class="notes-empty">' +
          '<span class="empty-mark" aria-hidden="true">∅</span>' +
          '<div><h3>No notes match that trail.</h3>' +
          '<p>Try a different keyword, or clear the filters and come back to the index.</p>' +
          (filtered ? '<button class="reset-button" type="button">Reset filters</button>' : "") +
          "</div></div>";
    };

    if (!A.length) {
      if (tagBox) tagBox.innerHTML = "";
      if (status) status.textContent = "";
      renderEmpty(false);
    } else {
      var tags = ["All"];
      A.forEach(function (article) {
        (Array.isArray(article.tags) ? article.tags : []).forEach(function (tag) {
          if (!tags.includes(tag)) tags.push(tag);
        });
      });
      var activeTag = "All";

      if (tagBox) {
        tagBox.innerHTML = tags.map(function (tag, i) {
          return '<button class="filter-btn' + (i === 0 ? " is-active" : "") + '" type="button" data-tag="' +
            escapeHtml(tag) + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + escapeHtml(tag) + "</button>";
        }).join("");
      }

      var renderNotes = function () {
        var query = search ? search.value.trim().toLowerCase() : "";
        var filtered = [];
        A.forEach(function (article, index) {
          var articleTags = Array.isArray(article.tags) ? article.tags : [];
          var haystack = [article.title, article.summary, article.series, articleTags.join(" ")]
            .join(" ").toLowerCase();
          var matchesTag = activeTag === "All" || articleTags.includes(activeTag);
          if (matchesTag && (!query || haystack.includes(query))) filtered.push({ article: article, index: index });
        });

        if (status) {
          var summary = filtered.length + (filtered.length === 1 ? " article" : " articles");
          if (activeTag !== "All") summary += " tagged “" + activeTag + "”";
          if (query) summary += " matching “" + (search ? search.value.trim() : "") + "”";
          status.textContent = filtered.length ? summary + "." : "No matching articles.";
        }

        if (!filtered.length) {
          renderEmpty(true);
          var reset = grid.querySelector(".reset-button");
          if (reset) reset.addEventListener("click", function () {
            activeTag = "All";
            if (search) search.value = "";
            if (tagBox) tagBox.querySelectorAll(".filter-btn").forEach(function (button) {
              var active = button.getAttribute("data-tag") === "All";
              button.classList.toggle("is-active", active);
              button.setAttribute("aria-pressed", String(active));
            });
            renderNotes();
            if (search) search.focus();
          });
          return;
        }

        grid.innerHTML = filtered.map(function (entry) {
          var a = entry.article;
          var tags = Array.isArray(a.tags) ? a.tags : [];
          var actor = tags.includes("APT29");
          var label = actor ? "THREAT ACTOR RESEARCH" : "THREAT INTELLIGENCE";
          var chips = tags.map(function (tag) { return '<span class="note-tag">' + escapeHtml(tag) + '</span>'; }).join("");
          return '<a class="note-entry" href="article.html?id=' + encodeURIComponent(a.slug) + '" aria-label="Read ' + escapeHtml(a.title) + '">' +
            '<div class="note-cover ' + (actor ? "cover-actor" : "cover-intel") + '" aria-hidden="true">' +
              '<span class="cover-corner">M / RESEARCH</span><div class="cover-orbit"><span></span><span></span><span></span></div>' +
              '<span class="cover-label">' + (actor ? "APT29 / ACTOR PROFILE" : "SIGNAL / INTELLIGENCE") + '</span></div>' +
            '<div class="note-main"><div class="note-top"><span class="note-series">' + label + '</span><time datetime="' + escapeHtml(a.date || "") + '">' + escapeHtml(formatDate(a.date)) + '</time></div>' +
              '<h3>' + escapeHtml(a.title) + '</h3><p class="note-summary">' + escapeHtml(a.summary || "") + '</p>' +
              '<div class="note-bottom"><div class="note-tags">' + chips + '</div><span class="note-cta">Read research <span class="note-arrow" aria-hidden="true">↗</span></span></div>' +
            '</div></a>';
        }).join("");
      };

      if (tagBox) tagBox.addEventListener("click", function (event) {
        var button = event.target.closest("[data-tag]");
        if (!button) return;
        activeTag = button.getAttribute("data-tag");
        tagBox.querySelectorAll(".filter-btn").forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        renderNotes();
      });
      if (search) search.addEventListener("input", renderNotes);
      renderNotes();
    }
  }

  // The single field-note reader.
  var articleBody = document.getElementById("article-body");
  if (articleBody) {
    var setMeta = function (selector, value) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute("content", value);
    };
    var notFound = function () {
      document.body.classList.add("is-not-found");
      document.title = "Note not found — Threat Intel Blogs";
      setMeta('meta[name="description"]', "The requested article could not be found.");
      setMeta('meta[property="og:title"]', "Note not found — Threat Intel Blogs");
      setMeta('meta[name="twitter:title"]', "Note not found — Threat Intel Blogs");
      var robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      robots.setAttribute("content", "noindex");
      document.head.appendChild(robots);
      var layout = document.querySelector(".article-layout");
      if (layout) {
        layout.innerHTML =
          '<div class="not-found">' +
            '<p class="section-index"><span>404</span> Note not found</p>' +
            "<h1>This article is <em>not available.</em></h1>" +
            "<p>The identifier in this link does not match a published article. It may have moved, or the link may be incomplete.</p>" +
            '<a class="button button-primary" href="index.html#notes"><span>Back to research</span><span class="button-arrow" aria-hidden="true">→</span></a>' +
          "</div>";
      }
    };

    var requested = new URLSearchParams(location.search).get("id");
    var article = null;
    var canonicalChanged = false;
    if (requested) {
      article = A.find(function (item) { return item.slug === requested; }) || null;
      if (!article) {
        article = A.find(function (item) {
          return Array.isArray(item.legacySlugs) && item.legacySlugs.includes(requested);
        }) || null;
        canonicalChanged = Boolean(article);
      }
    } else if (A.length) {
      article = A[0];
      canonicalChanged = true;
    }

    if (!article) {
      notFound();
    } else {
      if (canonicalChanged) {
        var nextUrl = new URL(location.href);
        nextUrl.searchParams.set("id", article.slug);
        history.replaceState(null, "", nextUrl.pathname + nextUrl.search);
      }

      var authorName = S.name || "Abdelrahman Mokbel";
      var series = article.series || "Research";
      var canonical = location.origin + location.pathname + "?id=" + encodeURIComponent(article.slug);
      document.title = article.title + " — " + authorName;
      document.getElementById("a-series").textContent = (article.tags || []).includes("APT29") ? "THREAT ACTOR RESEARCH / APT29" : "THREAT INTELLIGENCE RESEARCH";
      document.getElementById("a-title").textContent = article.title;
      document.getElementById("a-lede").textContent = article.summary || "";
      document.getElementById("rail-series").textContent = series;
      document.getElementById("rail-date").textContent = formatDate(article.date, true);

      var articleTags = Array.isArray(article.tags) ? article.tags : [];
      document.getElementById("a-meta").innerHTML =
        '<span class="meta-item"><span class="meta-key">Published</span><time datetime="' + escapeHtml(article.date || "") + '">' +
          escapeHtml(formatDate(article.date, true)) + "</time></span>" +
        '<span class="meta-item meta-topics"><span class="meta-key">Topics</span>' + articleTags.map(escapeHtml).join(" · ") + "</span>";

      setMeta('meta[name="description"]', article.summary || "");
      setMeta('meta[property="og:title"]', article.title + " — " + authorName);
      setMeta('meta[property="og:description"]', article.summary || "");
      setMeta('meta[property="og:url"]', canonical);
      setMeta('meta[name="twitter:title"]', article.title + " — " + authorName);
      setMeta('meta[name="twitter:description"]', article.summary || "");
      var canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) canonicalLink.setAttribute("href", canonical);

      articleBody.innerHTML = article.body || "";

      // Accessible copy controls for code snippets.
      articleBody.querySelectorAll("pre").forEach(function (pre) {
        var code = pre.querySelector("code");
        if (!code) return;
        var wrapper = document.createElement("div");
        wrapper.className = "code-block";
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);
        var copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.className = "code-copy";
        copyButton.textContent = "Copy code";
        wrapper.appendChild(copyButton);
        copyButton.addEventListener("click", function () {
          if (!navigator.clipboard || !navigator.clipboard.writeText) {
            copyButton.textContent = "Select code to copy";
            return;
          }
          navigator.clipboard.writeText(code.textContent).then(function () {
            copyButton.textContent = "Copied";
            setTimeout(function () { copyButton.textContent = "Copy code"; }, 2000);
          }).catch(function () { copyButton.textContent = "Select code to copy"; });
        });
      });


      // Give each section a stable anchor and build the contents rail.
      var headings = Array.prototype.slice.call(articleBody.querySelectorAll("h2"));
      headings.forEach(function (heading, index) {
        heading.id = "section-" + String(index + 1).padStart(2, "0");
      });
      var tocHtml = headings.map(function (heading, index) {
        return '<li><a href="#' + heading.id + '" data-toc-target="' + heading.id + '"><span class="toc-num">' +
          String(index + 1).padStart(2, "0") + "</span><span>" + escapeHtml(heading.textContent.replace(/^\s*\d{1,2}\s*[—.:-]\s*/, "")) + "</span></a></li>";
      }).join("");
      var tocList = document.getElementById("toc-list");
      var mobileToc = document.getElementById("toc-mobile-list");
      if (tocList) tocList.innerHTML = tocHtml;
      if (mobileToc) mobileToc.innerHTML = tocHtml;
      document.querySelectorAll(".toc-mobile a").forEach(function (link) {
        link.addEventListener("click", function () {
          var details = link.closest("details");
          if (details) details.open = false;
        });
      });

      if (headings.length && "IntersectionObserver" in window) {
        var tocLinks = Array.prototype.slice.call(document.querySelectorAll("[data-toc-target]"));
        var setActive = function (id) {
          tocLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("data-toc-target") === id);
          });
        };
        setActive(headings[0].id);
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        }, { rootMargin: "-12% 0px -72% 0px", threshold: 0 });
        headings.forEach(function (heading) { observer.observe(heading); });
      }

      var progressBar = document.getElementById("reading-progress-bar");
      var articleWrap = document.getElementById("article-body-wrap");
      if (progressBar && articleWrap) {
        var ticking = false;
        var updateProgress = function () {
          ticking = false;
          var rect = articleWrap.getBoundingClientRect();
          var top = rect.top + window.scrollY;
          var distance = Math.max(1, rect.height - window.innerHeight * 0.62);
          var ratio = Math.min(1, Math.max(0, (window.scrollY - top + 120) / distance));
          progressBar.style.transform = "scaleX(" + ratio + ")";
        };
        var requestProgress = function () {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateProgress);
          }
        };
        window.addEventListener("scroll", requestProgress, { passive: true });
        window.addEventListener("resize", requestProgress);
        window.addEventListener("load", updateProgress);
        updateProgress();
      }
    }
  }

  })();
