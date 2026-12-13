(function () {
  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pathPrefix() {
    return (window.location.pathname.indexOf("/articles/") !== -1 || window.location.pathname.indexOf("/cities/") !== -1 || window.location.pathname.indexOf("/comparisons/") !== -1) ? "../" : "";
  }

  function localPath(url) {
    var prefix = pathPrefix();
    if (url.charAt(0) === "/") {
      return prefix + url.slice(1);
    }
    return url;
  }

  function currentPage() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    return path;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function safeJsonObject(key) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      return false;
    }
    return true;
  }

  function safeRemoveItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      return false;
    }
    return true;
  }

  function renderHeader() {
    var host = document.querySelector("[data-include='header']");
    if (!host) return;
    var prefix = pathPrefix();
    var navItems = [
      ["start-here.html", "Move to Austria"],
      ["articles/jobs-in-austria-foreigners.html", "Work & Taxes"],
      ["comparisons/bank-accounts-austria.html", "Money"],
      ["articles/renting-in-austria.html", "Housing"],
      ["living-in-austria.html", "Life in Austria"],
      ["cities/vienna.html", "Cities"],
      ["tools.html", "Tools"]
    ];
    var page = currentPage();
    host.innerHTML =
      '<header class="site-header">' +
      '<div class="container nav-wrap">' +
      '<a class="brand" href="' + prefix + 'index.html" aria-label="LiveInAustria home">' +
      '<span class="brand-mark" aria-hidden="true"><img src="' + prefix + 'assets/img/logo-mark.svg" alt="" width="38" height="38"></span>' +
      '<span class="brand-copy"><strong>LiveInAustria.com</strong><small>Everything you need to live in Austria</small></span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span aria-hidden="true"></span></button>' +
      '<nav class="site-nav" id="site-nav" aria-label="Main navigation"><ul>' +
      navItems.map(function (item) {
        var href = prefix + item[0];
        var active = page === item[0].split("?")[0].split("/").pop() ? ' aria-current="page"' : "";
        return '<li><a href="' + href + '"' + active + '>' + item[1] + '</a></li>';
      }).join("") +
      '<li><a class="nav-search" href="' + prefix + 'blog.html#blog-search" aria-label="Search LiveInAustria guides"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none"></circle><path d="m16.5 16.5 4 4" fill="none"></path></svg><span>Search</span></a></li>' +
      '</ul></nav></div></header>';
  }

  function renderFooter() {
    var host = document.querySelector("[data-include='footer']");
    if (!host) return;
    var prefix = pathPrefix();
    host.innerHTML =
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-main">' +
      '<div class="footer-col footer-brand-col"><a class="brand" href="' + prefix + 'index.html">' +
      '<span class="brand-mark" aria-hidden="true"><img src="' + prefix + 'assets/img/logo-mark.svg" alt="" width="38" height="38"></span>' +
      '<span class="brand-copy"><strong>LiveInAustria.com</strong><small>Everything you need to live in Austria</small></span></a>' +
      '<p class="footer-summary">Practical, independent English-language guides for moving, working and building everyday life in Austria.</p></div>' +
      '<div class="footer-col"><h2>Popular guides</h2><ul>' +
      '<li><a href="' + prefix + 'articles/meldezettel-austria.html">Meldezettel</a></li>' +
      '<li><a href="' + prefix + 'articles/health-insurance-austria.html">Health insurance</a></li>' +
      '<li><a href="' + prefix + 'comparisons/bank-accounts-austria.html">Bank accounts</a></li>' +
      '<li><a href="' + prefix + 'articles/taxes-austria-newcomers.html">Taxes in Austria</a></li>' +
      '<li><a href="' + prefix + 'articles/residence-permits-austria.html">Residence permits</a></li>' +
      '<li><a href="' + prefix + 'articles/anmeldebescheinigung-austria.html">Anmeldebescheinigung</a></li></ul></div>' +
      '<div class="footer-col"><h2>About</h2><ul>' +
      '<li><a href="' + prefix + 'about.html">About us</a></li>' +
      '<li><a href="' + prefix + 'editorial-policy.html">Editorial policy</a></li>' +
      '<li><a href="' + prefix + 'contact.html">Contact</a></li>' +
      '<li><a href="' + prefix + 'affiliate-disclosure.html">How we may make money</a></li></ul></div>' +
      '<div class="footer-col footer-cta-col"><div class="footer-cta"><strong>New to Austria?</strong><p>Use the step-by-step moving checklist and keep your setup in one place.</p><a href="' + prefix + 'austria-moving-checklist.html">Open free checklist →</a></div></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© 2026 LiveInAustria.com</span><span>Independent guide — not a government website.</span><span><a href="' + prefix + 'privacy-policy.html">Privacy</a> · <a href="' + prefix + 'disclaimer.html">Disclaimer</a></span></div>' +
      '</div></footer>';
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        toggle.focus();
      }
    });
  }

  function catIconSvg(cat) {
    var icons = {
      Documents: '<path d="M6 2.5h8l4 4V21.5H6zM14 2.5v5h4M9 12h6M9 16h4"/>',
      Moving: '<circle cx="12" cy="12" r="9"/><path d="m14.5 9.5-5 2-2 5 5-2 2-5Z"/>',
      Money: '<path d="M3 9h18M5 9v9M9 9v9M15 9v9M19 9v9M3 19.5h18M12 3l9 4H3z"/>',
      Work: '<path d="M3 7.5h18v13H3zM8 7.5V4h8v3.5M3 12h18"/>',
      Health: '<path d="M12 21S3.5 16.1 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8C20.5 16.1 12 21 12 21Z"/>',
      Housing: '<path d="m3 11 9-7 9 7v10h-6v-6H9v6H3z"/>',
      "German Courses": '<path d="M4 5h16v11H7l-3 3V5z"/>',
      "Life in Austria": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
    };
    return '<span class="card-cat-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + (icons[cat] || icons.Documents) + '</svg></span>';
  }

  function articleCard(article) {
    var url = localPath(article.url);
    var isCompare = String(article.url || '').indexOf('/comparisons/') !== -1;
    var isTool = String(article.url || '').indexOf('salary-calculator') !== -1 || String(article.url || '').indexOf('red-white-red-card') !== -1 || String(article.url || '').indexOf('freelancing-self-employment') !== -1;
    var typePill = isCompare
      ? '<span class="tag type-compare">Comparison</span>'
      : (isTool ? '<span class="tag type-tool">Interactive Tool</span>' : '');
    return '<a class="card-link" href="' + url + '">' +
      '<article class="card"><div class="tag-row">' + catIconSvg(article.category) + '<span class="tag">' + escapeHtml(article.category) + '</span>' + typePill + '</div>' +
      '<h3>' + escapeHtml(article.title) + '</h3><p>' + escapeHtml(article.description) + '</p>' +
      '<div class="meta"><span>' + escapeHtml(article.readingTime) + ' · ' + escapeHtml(article.updated) + '</span><span class="card-read-cue">Read →</span></div>' +
      '</article></a>';
  }

  function renderArticleLists() {
    var articles = window.LIA_ARTICLES || [];
    document.querySelectorAll("[data-article-list]").forEach(function (host) {
      var count = parseInt(host.getAttribute("data-count") || articles.length, 10);
      var category = host.getAttribute("data-category");
      var currentSlug = document.body.getAttribute("data-article-slug");
      var currentArticle = articles.find(function (article) {
        return article.slug === currentSlug;
      });
      var list = articles.filter(function (article) {
        return (!category || article.category === category) && article.slug !== currentSlug;
      }).sort(function (a, b) {
        if (!currentArticle) return 0;
        return Number(b.category === currentArticle.category) - Number(a.category === currentArticle.category);
      }).slice(0, count);
      host.innerHTML = list.map(articleCard).join("");
    });
  }

  function setupBlog() {
    var grid = document.querySelector("[data-blog-grid]");
    if (!grid || !window.LIA_ARTICLES) return;
    var search = document.querySelector("[data-blog-search]");
    var counter = document.querySelector("[data-blog-count]");
    var buttons = Array.from(document.querySelectorAll("[data-category-filter]"));
    var params = new URLSearchParams(window.location.search);
    var activeCategory = params.get("category") || "All";
    if (params.get("search")) search.value = params.get("search");
    function render() {
      var query = (search.value || "").trim().toLowerCase();
      buttons.forEach(function (button) {
        button.classList.toggle("is-active", button.dataset.categoryFilter === activeCategory);
        button.setAttribute("aria-pressed", String(button.dataset.categoryFilter === activeCategory));
      });
      var filtered = window.LIA_ARTICLES.filter(function (article) {
        var u = String(article.url || '');
        var matchesCategory = activeCategory === "All"
          || (activeCategory === "Interactive Tools" && (u.indexOf('salary-calculator') !== -1 || u.indexOf('red-white-red-card') !== -1 || u.indexOf('freelancing-self-employment') !== -1))
          || (activeCategory === "Comparisons" && u.indexOf('/comparisons/') !== -1)
          || article.category === activeCategory;
        var haystack = (article.title + " " + article.description + " " + article.category).toLowerCase();
        return matchesCategory && (!query || haystack.indexOf(query) !== -1);
      });
      if (counter) {
        var suffix = activeCategory !== "All" ? " in " + activeCategory : "";
        counter.textContent = "Showing " + filtered.length + " of " + window.LIA_ARTICLES.length + " guides" + suffix;
      }
      grid.innerHTML = filtered.length
        ? filtered.map(articleCard).join("")
        : '<div class="empty-state"><p>No guides match that search yet.</p><button type="button" class="button secondary" data-clear-blog>Show all guides</button></div>';
    }
    grid.addEventListener("click", function (event) {
      if (event.target.matches("[data-clear-blog]")) {
        search.value = "";
        activeCategory = "All";
        render();
      }
    });
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeCategory = button.dataset.categoryFilter;
        render();
      });
    });
    search.addEventListener("input", render);
    render();
  }

  function setupForms() {
    document.querySelectorAll("[data-email-form]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var data = new FormData(form);
        var signup = {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "").trim(),
          createdAt: new Date().toISOString()
        };
        var message = form.querySelector(".form-message");
        if (!signup.email || signup.email.indexOf("@") === -1) {
          message.textContent = "Please enter a valid email address.";
          return;
        }
        try {
          var signups;
          try {
            signups = JSON.parse(localStorage.getItem("lia_checklist_signups") || "[]");
          } catch (parseError) {
            signups = [];
          }
          if (!Array.isArray(signups)) signups = [];
          var existingIndex = signups.findIndex(function (item) {
            return String(item.email || "").toLowerCase() === signup.email.toLowerCase();
          });
          if (existingIndex >= 0) signups[existingIndex] = signup;
          else signups.push(signup);
          var savedSignup = safeSetItem("lia_checklist_signups", JSON.stringify(signups));
          form.reset();
          message.textContent = savedSignup ? "Thank you. Your checklist is ready on this page. You can print it or save it." : "Your checklist is ready on this page. Your browser did not allow local saving.";
        } catch (error) {
          message.textContent = "Your browser blocked local saving. You can still open and print the checklist on this page.";
        }
      });
    });

    document.querySelectorAll("[data-contact-form]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var message = form.querySelector(".form-message");
        message.textContent = "Please use the email link on this page to contact Live in Austria.";
      });
    });
  }

  function setupBackToTop() {
    var button = document.createElement("button");
    button.className = "back-to-top";
    button.type = "button";
    button.setAttribute("aria-label", "Back to top");
    button.setAttribute("title", "Back to top");
    button.textContent = "↑";
    document.body.appendChild(button);
    window.addEventListener("scroll", function () {
      button.classList.toggle("is-visible", window.scrollY > 500);
    }, { passive: true });
    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  function setupToc() {
    var toc = document.querySelector("[data-toc]");
    var content = document.querySelector(".article-content");
    if (!toc || !content) return;
    var headings = Array.from(content.querySelectorAll("h2[id]"));
    if (!headings.length) return;
    toc.innerHTML = '<strong>On this page</strong>' + headings.map(function (heading) {
      return '<a href="#' + heading.id + '">' + heading.textContent + '</a>';
    }).join("");
    var links = Array.from(toc.querySelectorAll("a"));
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            links.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      }, { rootMargin: "-20% 0px -70% 0px" });
      headings.forEach(function (heading) { observer.observe(heading); });
    }
  }

  var checklistData = {
    "first-week": [
      "Confirm address registration steps",
      "Save phone, address and emergency details",
      "Prepare bank account documents",
      "Clarify health insurance path",
      "Choose local transport ticket or pass",
      "Ask employer or university for onboarding documents"
    ],
    documents: [
      "Passport or national ID",
      "Rental contract or accommodation confirmation",
      "Employment, study or income documents",
      "Health insurance confirmation",
      "Civil status documents if relevant",
      "Translations or certified copies if officially required"
    ],
    apartment: [
      "Check total monthly cost",
      "Ask whether registration is possible",
      "Inspect heating, windows and water pressure",
      "Check transport and local shops",
      "Review deposit and contract terms",
      "Verify landlord or agency before paying"
    ]
  };

  var movingChecklist = {
    "Before arriving": [
      "Verify your legal path with official sources",
      "Prepare digital and paper document folders",
      "Book suitable initial accommodation",
      "Check whether your address can support registration"
    ],
    "First 3 days": [
      "Activate phone access",
      "Save your address and emergency information",
      "Learn local transport options",
      "Confirm address paperwork with your accommodation provider"
    ],
    "First week": [
      "Handle address registration if required",
      "Prepare bank account documents",
      "Clarify health insurance",
      "Ask employer or university for onboarding steps"
    ],
    "First month": [
      "Move toward stable housing",
      "Track real monthly costs",
      "Create a routine for official mail",
      "Start regular German learning"
    ],
    Documents: [
      "ID or passport",
      "Rental or accommodation documents",
      "Work or study documents",
      "Insurance confirmations",
      "Copies and translations where officially required"
    ],
    Housing: [
      "Review rental costs and deposit",
      "Ask about Meldezettel support",
      "Keep handover records",
      "Store payment confirmations"
    ],
    Banking: [
      "Compare account fees",
      "Check salary and rent compatibility",
      "Use official bank channels",
      "Store IBAN and account documents securely"
    ],
    "Health insurance": [
      "Identify your insurance path",
      "Ask what proof is needed",
      "Store confirmations",
      "Check doctor coverage before treatment if unsure"
    ],
    "Work/study": [
      "Verify work or study requirements",
      "Prepare certificates and references",
      "Confirm onboarding documents",
      "Keep official letters"
    ],
    "German course": [
      "Define your learning goal",
      "Choose online, classroom or hybrid",
      "Check AMS, WAFF or OEIF support if relevant",
      "Practice weekly outside class"
    ],
    "Emergency numbers": [
      "Save Austrian emergency contacts",
      "Know your nearest pharmacy and hospital",
      "Keep insurance details accessible",
      "Share your address with trusted contacts"
    ]
  };

  function renderChecklist(host, key, items) {
    var saved = safeJsonObject("lia_tool_" + key);
    host.innerHTML = '<ul class="tool-checklist">' + items.map(function (item, index) {
      var id = key + "-" + index;
      return '<li><label><input type="checkbox" data-tool-key="' + key + '" data-tool-index="' + index + '"' + (saved[index] ? " checked" : "") + '> <span>' + escapeHtml(item) + '</span></label></li>';
    }).join("") + '</ul>';
  }

  function setupTools() {
    document.querySelectorAll("[data-tool-checklist]").forEach(function (host) {
      var key = host.getAttribute("data-tool-checklist");
      renderChecklist(host, key, checklistData[key] || []);
    });

    document.addEventListener("change", function (event) {
      var input = event.target;
      if (!input.matches("[data-tool-key]")) return;
      var key = input.getAttribute("data-tool-key");
      var index = input.getAttribute("data-tool-index");
      var saved = safeJsonObject("lia_tool_" + key);
      saved[index] = input.checked;
      safeSetItem("lia_tool_" + key, JSON.stringify(saved));
    });

    document.querySelectorAll("[data-reset-tool]").forEach(function (button) {
      button.addEventListener("click", function () {
        var key = button.getAttribute("data-reset-tool");
        safeRemoveItem("lia_tool_" + key);
        var host = document.querySelector('[data-tool-checklist="' + key + '"]');
        if (host) renderChecklist(host, key, checklistData[key] || []);
      });
    });

    var costForm = document.querySelector("[data-cost-estimator]");
    if (costForm) {
      var inputs = Array.from(costForm.querySelectorAll("input"));
      var monthly = costForm.querySelector("[data-monthly-total]");
      var yearly = costForm.querySelector("[data-yearly-total]");
      function updateCosts() {
        var total = inputs.reduce(function (sum, input) {
          safeSetItem("lia_cost_" + input.id, input.value);
          return sum + (parseFloat(input.value) || 0);
        }, 0);
        monthly.textContent = total.toLocaleString(undefined, { maximumFractionDigits: 2 });
        yearly.textContent = (total * 12).toLocaleString(undefined, { maximumFractionDigits: 2 });
      }
      inputs.forEach(function (input) {
        input.value = safeGetItem("lia_cost_" + input.id) || "";
        input.addEventListener("input", updateCosts);
      });
      var resetCosts = document.querySelector("[data-reset-costs]");
      if (resetCosts) resetCosts.addEventListener("click", function () {
        inputs.forEach(function (input) {
          input.value = "";
          safeRemoveItem("lia_cost_" + input.id);
        });
        updateCosts();
      });
      updateCosts();
    }

    var courseForm = document.querySelector("[data-course-chooser]");
    if (courseForm) {
      var result = courseForm.querySelector("[data-course-result]");
      var fields = Array.from(courseForm.querySelectorAll("input, select"));
      function updateCourse() {
        var hours = parseFloat(courseForm.elements.hours.value) || 0;
        var purpose = courseForm.elements.purpose.value;
        var format = courseForm.elements.format.value;
        var intensity = hours >= 10 ? "intensive course" : hours >= 5 ? "regular part-time course" : "light weekly course plus self-study";
        result.innerHTML = '<strong>Suggested intensity:</strong> ' + intensity + '<br><strong>Suggested format:</strong> ' + escapeHtml(format) + '<p>Next steps: take a placement test, compare class size and schedule, ask about certificates if needed, and check AMS, WAFF or OEIF options if relevant for ' + escapeHtml(purpose) + '.</p>';
        fields.forEach(function (field) {
          safeSetItem("lia_course_" + field.name, field.value);
        });
      }
      fields.forEach(function (field) {
        field.value = safeGetItem("lia_course_" + field.name) || field.value;
        field.addEventListener("input", updateCourse);
        field.addEventListener("change", updateCourse);
      });
      var resetCourse = document.querySelector("[data-reset-course]");
      if (resetCourse) resetCourse.addEventListener("click", function () {
        fields.forEach(function (field) {
          safeRemoveItem("lia_course_" + field.name);
        });
        courseForm.reset();
        updateCourse();
      });
      updateCourse();
    }
  }

  function setupMovingChecklist() {
    var host = document.querySelector("[data-moving-checklist]");
    if (!host) return;
    var progressHost = document.querySelector("[data-checklist-progress]");
    function updateProgress(saved) {
      if (!progressHost) return;
      var total = 0, done = 0;
      Object.keys(movingChecklist).forEach(function (group) {
        movingChecklist[group].forEach(function (_, index) {
          total++;
          if (saved[group + "-" + index]) done++;
        });
      });
      var pct = total ? Math.round((done / total) * 100) : 0;
      progressHost.innerHTML =
        '<div class="checklist-progress-top"><span>Your move progress: ' + done + ' of ' + total + ' tasks completed</span><span>' + pct + '%</span></div>' +
        '<div class="checklist-progress-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><div class="checklist-progress-fill" style="width:' + pct + '%"></div></div>';
    }
    function render() {
      var saved = safeJsonObject("lia_moving_checklist");
      host.innerHTML = Object.keys(movingChecklist).map(function (group) {
        return '<article class="card"><h2>' + escapeHtml(group) + '</h2><ul class="tool-checklist">' + movingChecklist[group].map(function (item, index) {
          var key = group + "-" + index;
          return '<li><label><input type="checkbox" data-moving-key="' + escapeHtml(key) + '"' + (saved[key] ? " checked" : "") + '> <span>' + escapeHtml(item) + '</span></label></li>';
        }).join("") + '</ul></article>';
      }).join("");
      updateProgress(saved);
    }
    render();
    host.addEventListener("change", function (event) {
      if (!event.target.matches("[data-moving-key]")) return;
      var saved = safeJsonObject("lia_moving_checklist");
      saved[event.target.getAttribute("data-moving-key")] = event.target.checked;
      safeSetItem("lia_moving_checklist", JSON.stringify(saved));
      updateProgress(saved);
    });
    var reset = document.querySelector("[data-reset-moving]");
    if (reset) reset.addEventListener("click", function () {
      safeRemoveItem("lia_moving_checklist");
      render();
    });
    var print = document.querySelector("[data-print-checklist]");
    if (print) print.addEventListener("click", function () {
      window.print();
    });
  }


  function setupPrivacyConsent() {
    var key = "lia_analytics_consent";
    var choice = safeGetItem(key);
    function loadAnalytics() {
      if (window.__liaAnalyticsLoaded) return;
      window.__liaAnalyticsLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', 'G-CCPTVZJSXR', { anonymize_ip: true });
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=G-CCPTVZJSXR';
      document.head.appendChild(script);
    }
    if (choice === 'accepted') { loadAnalytics(); return; }
    if (choice === 'rejected') return;
    var banner = document.createElement('div');
    banner.className = 'consent-banner';
    banner.setAttribute('role','dialog');
    banner.setAttribute('aria-label','Analytics privacy choice');
    banner.innerHTML = '<div><strong>Your privacy, your choice</strong><p>LiveInAustria uses optional Google Analytics to understand which guides are useful. Analytics will not load unless you accept.</p></div><div class="consent-actions"><button class="button secondary" type="button" data-consent="reject">Reject analytics</button><button class="button" type="button" data-consent="accept">Accept analytics</button><a href="/privacy-policy.html">Privacy</a></div>';
    document.body.appendChild(banner);
    banner.addEventListener('click', function(event){
      var action = event.target.getAttribute('data-consent');
      if (!action) return;
      safeSetItem(key, action === 'accept' ? 'accepted' : 'rejected');
      banner.remove();
      if (action === 'accept') loadAnalytics();
    });
  }

  function setupPersonaBuilder() {
    var host = document.querySelector('[data-persona-builder]');
    if (!host) return;
    var citizenship = host.querySelector('[name="citizenship"]');
    var purpose = host.querySelector('[name="purpose"]');
    var result = host.querySelector('[data-persona-result]');
    function render(){
      var residence = citizenship.value === 'eu'
        ? '<strong>Your residence reminder:</strong> If you are an EU/EEA/Swiss citizen staying longer than 3 months, check whether you need an <a href="articles/anmeldebescheinigung-austria.html">Anmeldebescheinigung</a> within 4 months of entering Austria.'
        : '<strong>Your residence reminder:</strong> Your right to live/work in Austria depends on your specific non-EU residence route. Start with the <a href="articles/residence-permits-austria.html">residence permit guide</a> and <a href="articles/red-white-red-card-austria.html">Red-White-Red Card overview</a>.';
      var purposeText = {work:'For work, also prepare employment and payroll documents.',study:'For study, keep admission/enrolment and insurance documents ready.',family:'For family moves, civil-status documents may become important.', 'self-employed':'For self-employment, verify residence, tax and social-insurance obligations before relying on a checklist.'}[purpose.value];
      result.innerHTML = residence + '<span>' + purposeText + '</span>';
      safeSetItem('lia_persona_citizenship', citizenship.value);
      safeSetItem('lia_persona_purpose', purpose.value);
    }
    citizenship.value = safeGetItem('lia_persona_citizenship') || citizenship.value;
    purpose.value = safeGetItem('lia_persona_purpose') || purpose.value;
    citizenship.addEventListener('change',render); purpose.addEventListener('change',render); render();
  }

  function calculateAustrianSalary(monthlyGross, year, state) {
    var gross = Math.max(0, Number(monthlyGross) || 0);
    var cfg = year === '2027' ? {
      year: '2027',
      geringfuegig: 551.10,
      hbgMonthly: 7410,
      hbgSzAnnual: 14820,
      vab: 508,
      brackets: [
        [13846, 0.00],
        [22491, 0.20],
        [37285, 0.30],
        [71960, 0.40],
        [107236, 0.48],
        [1000000, 0.50],
        [Infinity, 0.55]
      ],
      avRate: function (g) {
        if (g <= 2327) return 0.01;
        if (g <= 2539) return 0.02;
        return 0.0295;
      }
    } : {
      year: '2026',
      geringfuegig: 551.10,
      hbgMonthly: 6930,
      hbgSzAnnual: 13860,
      vab: 496,
      brackets: [
        [13539, 0.00],
        [21992, 0.20],
        [36458, 0.30],
        [70365, 0.40],
        [104859, 0.48],
        [1000000, 0.50],
        [Infinity, 0.55]
      ],
      avRate: function (g) {
        if (g <= 2225) return 0.00;
        if (g <= 2427) return 0.01;
        if (g <= 2630) return 0.02;
        return 0.0295;
      }
    };

    var isMarginal = gross <= cfg.geringfuegig;
    var wbfRate = state === 'vienna' ? 0.0075 : 0.005;
    var regularSvBase = Math.min(gross, cfg.hbgMonthly);
    var regularSvRate = isMarginal ? 0 : (0.0387 + 0.1025 + cfg.avRate(gross) + 0.005 + wbfRate);
    var regularMonthlySv = regularSvBase * regularSvRate;

    var annualTaxableRegular = Math.max(0, (gross - regularMonthlySv) * 12 - (isMarginal ? 0 : 132));
    var annualRegularTax = 0;
    var prevLimit = 0;
    for (var i = 0; i < cfg.brackets.length; i++) {
      var limit = cfg.brackets[i][0];
      var rate = cfg.brackets[i][1];
      if (annualTaxableRegular > prevLimit) {
        var slice = Math.min(annualTaxableRegular, limit) - prevLimit;
        annualRegularTax += slice * rate;
        prevLimit = limit;
      }
    }
    annualRegularTax = Math.max(0, annualRegularTax - cfg.vab);
    var regularMonthlyTax = annualRegularTax / 12;
    var regularMonthlyNet = Math.max(0, gross - regularMonthlySv - regularMonthlyTax);

    // 13th + 14th Sonderzahlungen (2 payments, simplified § 67 EStG within Jahressechstel)
    var szAnnualGross = gross * 2;
    var szSvBase = Math.min(szAnnualGross, cfg.hbgSzAnnual);
    var szSvRate = isMarginal ? 0 : (0.0387 + 0.1025 + cfg.avRate(gross));
    var szAnnualSv = szSvBase * szSvRate;
    var szTaxable = Math.max(0, szAnnualGross - szAnnualSv);
    var szAnnualTax = 0;
    if (szTaxable > 2615) {
      var aboveFree = Math.max(0, szTaxable - 620);
      var at6 = Math.min(aboveFree, 24380);
      var at27 = Math.min(Math.max(0, aboveFree - 24380), 25000);
      var at3575 = Math.min(Math.max(0, aboveFree - 49380), 33333);
      var at50 = Math.max(0, aboveFree - 82713);
      szAnnualTax = at6 * 0.06 + at27 * 0.27 + at3575 * 0.3575 + at50 * 0.50;
    }
    var szAnnualNet = Math.max(0, szAnnualGross - szAnnualSv - szAnnualTax);
    var szSingleNet = szAnnualNet / 2;

    var annualGross = gross * 14;
    var annualSv = regularMonthlySv * 12 + szAnnualSv;
    var annualTax = annualRegularTax + szAnnualTax;
    var annualNet = regularMonthlyNet * 12 + szAnnualNet;

    return {
      year: cfg.year,
      isMarginal: isMarginal,
      monthlyGross: gross,
      annualGross: annualGross,
      regularMonthlySv: regularMonthlySv,
      regularMonthlyTax: regularMonthlyTax,
      regularMonthlyNet: regularMonthlyNet,
      szSingleNet: szSingleNet,
      annualSv: annualSv,
      annualTax: annualTax,
      annualNet: annualNet
    };
  }

  function setupSalaryCalculator() {
    var input = document.getElementById('gross-monthly');
    var result = document.getElementById('salary-result');
    if (!input || !result) return;
    var yearSelect = document.getElementById('salary-year');
    var stateSelect = document.getElementById('salary-state');

    function euro(n) {
      return '€' + Math.round(n).toLocaleString('en-US');
    }

    function render() {
      var year = yearSelect ? yearSelect.value : '2026';
      var state = stateSelect ? stateSelect.value : 'standard';
      var r = calculateAustrianSalary(input.value, year, state);
      var marginalNote = r.isMarginal
        ? '<p class="salary-note"><strong>Marginal employment note:</strong> At or below €551.10/month (<em>Geringfügigkeitsgrenze</em>), standard employee social insurance and wage tax do not apply, though voluntary ÖGK opt-in (§ 19a ASVG) may be relevant.</p>'
        : '';
      var netPct = r.annualGross > 0 ? Math.round((r.annualNet / r.annualGross) * 100) : 0;
      var svPct = r.annualGross > 0 ? Math.round((r.annualSv / r.annualGross) * 100) : 0;
      var taxPct = r.annualGross > 0 ? Math.max(0, 100 - netPct - svPct) : 0;
      result.innerHTML =
        '<div class="salary-breakdown">' +
        '<div class="salary-kpis">' +
        '<div class="salary-kpi"><span>Regular monthly net (12×)</span><strong>' + euro(r.regularMonthlyNet) + '</strong><small>Estimated standard month</small></div>' +
        '<div class="salary-kpi"><span>13th &amp; 14th net (each)</span><strong>' + euro(r.szSingleNet) + '</strong><small>Holiday &amp; Christmas bonus</small></div>' +
        '<div class="salary-kpi"><span>Estimated annual net</span><strong>' + euro(r.annualNet) + '</strong><small>From ' + euro(r.annualGross) + ' annual gross (14×)</small></div>' +
        '</div>' +
        '<div class="salary-bar-wrap" aria-label="Annual gross salary split">' +
        '<div class="salary-bar">' +
        '<div class="salary-bar-net" style="width:' + netPct + '%"></div>' +
        '<div class="salary-bar-sv" style="width:' + svPct + '%"></div>' +
        '<div class="salary-bar-tax" style="width:' + taxPct + '%"></div>' +
        '</div>' +
        '<div class="salary-bar-legend">' +
        '<span><i style="background:#0d7a58"></i>Net take-home ' + netPct + '%</span>' +
        '<span><i style="background:#0e5a9e"></i>Social security ' + svPct + '%</span>' +
        '<span><i style="background:#d97706"></i>Income tax ' + taxPct + '%</span>' +
        '</div></div>' +
        '<table class="salary-table"><thead><tr><th>Component (' + escapeHtml(r.year) + ' estimate)</th><th>Monthly (12×)</th><th>Annual (14×)</th></tr></thead><tbody>' +
        '<tr><td>Gross salary</td><td>' + euro(r.monthlyGross) + '</td><td>' + euro(r.annualGross) + '</td></tr>' +
        '<tr><td>Employee social security (SV)</td><td>−' + euro(r.regularMonthlySv) + '</td><td>−' + euro(r.annualSv) + '</td></tr>' +
        '<tr><td>Income / wage tax (Lohnsteuer)</td><td>−' + euro(r.regularMonthlyTax) + '</td><td>−' + euro(r.annualTax) + '</td></tr>' +
        '<tr><td><strong>Estimated net pay</strong></td><td><strong>' + euro(r.regularMonthlyNet) + '</strong></td><td><strong>' + euro(r.annualNet) + '</strong></td></tr>' +
        '</tbody></table>' +
        marginalNote +
        '<p class="salary-note"><strong>Estimate only:</strong> Based on published BMF ' + escapeHtml(r.year) + ' income tax brackets, the automatic €132 <em>Werbungskostenpauschale</em>, standard <em>Verkehrsabsetzbetrag</em> and ÖGK employee rates for standard employees without children, commuter allowances (<em>Pendlerpauschale</em>) or taxable benefits. 13th/14th pay is shown as the average of both special payments; lower incomes may also qualify for an additional <em>Zuschlag</em> via annual FinanzOnline assessment. Always verify exact figures with the <a href="https://bruttonetto.arbeiterkammer.at/" rel="noopener">Arbeiterkammer calculator ↗</a>.</p>' +
        '</div>';
    }

    input.addEventListener('input', render);
    if (yearSelect) yearSelect.addEventListener('change', render);
    if (stateSelect) stateSelect.addEventListener('change', render);
    render();
  }

  function setupRwrCalculator() {
    var rootEl = document.querySelector('[data-rwr-calculator]');
    if (!rootEl) return;
    var catEl = rootEl.querySelector('#rwr-category');
    var qualEl = rootEl.querySelector('#rwr-qual');
    var expGenEl = rootEl.querySelector('#rwr-exp-gen');
    var expAtEl = rootEl.querySelector('#rwr-exp-at');
    var deEl = rootEl.querySelector('#rwr-german');
    var enEl = rootEl.querySelector('#rwr-english');
    var extraEl = rootEl.querySelector('#rwr-extra');
    var ageEl = rootEl.querySelector('#rwr-age');
    var extraLabel = rootEl.querySelector('[data-rwr-extra-label]');
    var resultEl = rootEl.querySelector('#rwr-result');

    function populateOptions() {
      var cat = catEl.value;
      var qPrev = qualEl.value;
      var aPrev = ageEl.value;
      var ePrev = extraEl.value;
      if (cat === 'vhq') {
        qualEl.innerHTML =
          '<option value="20">4-year university degree (20 pts)</option>' +
          '<option value="30" selected>MINT / STEM university degree (30 pts)</option>' +
          '<option value="40">PhD / Habilitation (40 pts)</option>' +
          '<option value="0">No 4-year university degree (0 pts)</option>';
        ageEl.innerHTML =
          '<option value="20" selected>Up to age 35 (20 pts)</option>' +
          '<option value="15">Age 36–40 (15 pts)</option>' +
          '<option value="10">Age 41–45 (10 pts)</option>' +
          '<option value="0">Over age 45 (0 pts)</option>';
        if (extraLabel) extraLabel.textContent = 'Studies in Austria';
        extraEl.innerHTML =
          '<option value="0" selected>No studies in Austria (0 pts)</option>' +
          '<option value="5">Completed 2nd stage / half degree in Austria (5 pts)</option>' +
          '<option value="10">Completed full degree in Austria (10 pts)</option>';
      } else if (cat === 'shortage') {
        qualEl.innerHTML =
          '<option value="30" selected>Completed vocational training / degree in shortage occupation (30 pts)</option>' +
          '<option value="0">No matching formal qualification (0 pts)</option>';
        ageEl.innerHTML =
          '<option value="15" selected>Up to age 30 (15 pts)</option>' +
          '<option value="10">Age 31–40 (10 pts)</option>' +
          '<option value="5">Age 41–50 (5 pts)</option>' +
          '<option value="0">Over age 50 (0 pts)</option>';
        if (extraLabel) extraLabel.textContent = 'Bonus (English corporate language / other B1)';
        extraEl.innerHTML =
          '<option value="0" selected>None (0 pts)</option>' +
          '<option value="5">Corporate language English OR B1 FR/ES/BCS (+5 pts)</option>' +
          '<option value="10">Corporate language English + B1 FR/ES/BCS (+10 pts)</option>';
      } else {
        qualEl.innerHTML =
          '<option value="30" selected>University degree ≥ 3 years (30 pts)</option>' +
          '<option value="25">General university entrance qualification (25 pts)</option>' +
          '<option value="20">Completed vocational training / special skills (20 pts)</option>' +
          '<option value="0">None of the above (0 pts)</option>';
        ageEl.innerHTML =
          '<option value="15" selected>Up to age 30 (15 pts)</option>' +
          '<option value="10">Age 31–40 (10 pts)</option>' +
          '<option value="5">Age 41–50 (5 pts)</option>' +
          '<option value="0">Over age 50 (0 pts)</option>';
        if (extraLabel) extraLabel.textContent = 'Bonus (English corporate language / other B1)';
        extraEl.innerHTML =
          '<option value="0" selected>None (0 pts)</option>' +
          '<option value="5">Corporate language English OR B1 FR/ES/BCS (+5 pts)</option>' +
          '<option value="10">Corporate language English + B1 FR/ES/BCS (+10 pts)</option>';
      }
      if ([].some.call(qualEl.options, function (o) { return o.value === qPrev; })) qualEl.value = qPrev;
      if ([].some.call(ageEl.options, function (o) { return o.value === aPrev; })) ageEl.value = aPrev;
      if ([].some.call(extraEl.options, function (o) { return o.value === ePrev; })) extraEl.value = ePrev;
    }

    function render() {
      var cat = catEl.value;
      var passMark = cat === 'vhq' ? 70 : 55;
      var maxScore = cat === 'vhq' ? 100 : 90;
      var qualPts = Number(qualEl.value) || 0;
      var genYrs = Math.max(0, Math.min(30, Number(expGenEl.value) || 0));
      var atYrs = Math.max(0, Math.min(30, Number(expAtEl.value) || 0));
      var expPts = cat === 'vhq'
        ? Math.min(20, Math.round((genYrs + atYrs) * 2))
        : Math.min(20, Math.round(genYrs * 2 + atYrs * 4));
      var dePts = Number(deEl.value) || 0;
      var enPts = Number(enEl.value) || 0;
      var extraVal = Number(extraEl.value) || 0;
      var langPts = cat === 'vhq'
        ? Math.min(10, Math.max(dePts, enPts))
        : Math.min(25, dePts + enPts + (extraVal >= 10 ? 5 : 0));
      var bonusPts = cat === 'vhq'
        ? extraVal
        : (extraVal >= 5 ? 5 : 0);
      var agePts = Number(ageEl.value) || 0;
      var total = Math.min(maxScore, qualPts + expPts + langPts + agePts + bonusPts);
      var meets = total >= passMark;
      var diff = Math.abs(total - passMark);
      var pct = Math.min(100, Math.round((total / maxScore) * 100));
      var catHint = cat === 'vhq'
        ? 'Qualifies for a 6-month Job Seeker Visa to look for a matching role in Austria.'
        : (cat === 'shortage'
          ? 'Also requires a binding job offer in an official Shortage Occupation (Mangelberuf) at collective agreement pay.'
          : 'Also requires a binding job offer meeting the indexed statutory minimum gross salary + AMS labor-market check.');

      resultEl.innerHTML =
        '<div class="salary-breakdown">' +
        '<div class="salary-kpis">' +
        '<div class="salary-kpi"><span>Estimated RWR Score</span><strong>' + total + ' / ' + maxScore + '</strong><small>Based on official criteria</small></div>' +
        '<div class="salary-kpi"><span>Category Pass Mark</span><strong>' + passMark + ' pts</strong><small>Minimum required</small></div>' +
        '<div class="salary-kpi" style="' + (meets ? 'background:var(--emerald-bg);border-color:rgba(13,122,88,0.25)' : 'background:var(--amber-bg);border-color:#f0d7a0') + '"><span>Threshold Status</span><strong>' + (meets ? 'Meets (+' + diff + ' pts)' : 'Needs +' + diff + ' pts') + '</strong><small>' + (meets ? 'Above minimum score' : 'Below minimum score') + '</small></div>' +
        '</div>' +
        '<div class="checklist-progress-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" style="margin-bottom:16px"><div class="checklist-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<table class="salary-table"><thead><tr><th>Scoring criterion</th><th>Earned</th><th>Max</th></tr></thead><tbody>' +
        '<tr><td>Qualifications &amp; education</td><td>' + qualPts + '</td><td>' + (cat === 'vhq' ? '40' : '30') + '</td></tr>' +
        '<tr><td>Relevant work experience</td><td>' + expPts + '</td><td>20</td></tr>' +
        '<tr><td>Certified language skills</td><td>' + langPts + '</td><td>' + (cat === 'vhq' ? '10' : '25') + '</td></tr>' +
        '<tr><td>Age</td><td>' + agePts + '</td><td>' + (cat === 'vhq' ? '20' : '15') + '</td></tr>' +
        '<tr><td>' + (cat === 'vhq' ? 'Studies in Austria' : 'Corporate English bonus') + '</td><td>' + bonusPts + '</td><td>' + (cat === 'vhq' ? '10' : '5') + '</td></tr>' +
        '<tr><td><strong>Total Estimated Score</strong></td><td><strong>' + total + '</strong></td><td><strong>' + maxScore + '</strong></td></tr>' +
        '</tbody></table>' +
        '<p class="salary-note"><strong>Note:</strong> ' + catHint + ' Always verify your final documentary points directly in the official <a href="https://www.migration.gv.at/en/service-and-links/points-calculator/" rel="noopener">Migration Austria Points Calculator ↗</a>.</p>' +
        '</div>';
    }

    catEl.addEventListener('change', function () { populateOptions(); render(); });
    [qualEl, expGenEl, expAtEl, deEl, enEl, extraEl, ageEl].forEach(function (el) {
      el.addEventListener('input', render);
      el.addEventListener('change', render);
    });
    populateOptions();
    render();
  }

  function setupSvsCalculator() {
    var rootEl = document.querySelector('[data-svs-calculator]');
    if (!rootEl) return;
    var profitEl = rootEl.querySelector('#svs-profit');
    var yearEl = rootEl.querySelector('#svs-year');
    var typeEl = rootEl.querySelector('#svs-type');
    var resultEl = rootEl.querySelector('#svs-result');

    function fmt(n) { return '€' + Math.round(n).toLocaleString('en-US'); }

    function render() {
      var profit = Math.max(0, Number(profitEl.value) || 0);
      var year = yearEl ? yearEl.value : '2026';
      var type = typeEl ? typeEl.value : 'gewerbe';
      var minAnnualBase = 551.10 * 12; // €6,613.20
      var maxAnnualBase = 8085 * 12;   // €97,020.00
      var accidentAnnual = 12.95 * 12; // €155.40
      var exemptNs = (type === 'ns' && profit <= minAnnualBase);

      var svsBase = exemptNs ? 0 : Math.min(maxAnnualBase, Math.max(minAnnualBase, profit));
      var svsPv = svsBase * 0.1850;
      var svsKv = svsBase * 0.0680;
      var svsBv = svsBase * 0.0153;
      var svsUv = exemptNs ? 0 : accidentAnnual;
      var totalSvs = svsPv + svsKv + svsBv + svsUv;

      var minProvisionalSvs = (minAnnualBase * 0.2683) + accidentAnnual;
      var nachzahlungRisk = exemptNs ? 0 : Math.max(0, totalSvs - minProvisionalSvs);

      var profitAfterSvs = Math.max(0, profit - totalSvs);
      var grundfreibetrag = Math.min(profitAfterSvs, 33000) * 0.15;
      var taxable = Math.max(0, profitAfterSvs - grundfreibetrag);

      var brackets = year === '2027'
        ? [[13846, 0], [22491, 0.20], [37285, 0.30], [71960, 0.40], [107236, 0.48], [1000000, 0.50], [Infinity, 0.55]]
        : [[13539, 0], [21992, 0.20], [36458, 0.30], [70365, 0.40], [104859, 0.48], [1000000, 0.50], [Infinity, 0.55]];
      var tax = 0, prev = 0;
      for (var i = 0; i < brackets.length; i++) {
        var upper = brackets[i][0], rate = brackets[i][1];
        if (taxable > prev) {
          tax += (Math.min(taxable, upper) - prev) * rate;
          prev = upper;
        }
      }
      var annualNet = Math.max(0, profit - totalSvs - tax);
      var monthlyNet = annualNet / 12;

      var netPct = profit > 0 ? Math.round((annualNet / profit) * 100) : 0;
      var svsPct = profit > 0 ? Math.round((totalSvs / profit) * 100) : 0;
      var taxPct = profit > 0 ? Math.max(0, 100 - netPct - svsPct) : 0;

      resultEl.innerHTML =
        '<div class="salary-breakdown">' +
        '<div class="salary-kpis">' +
        '<div class="salary-kpi"><span>Estimated Monthly Net</span><strong>' + fmt(monthlyNet) + '</strong><small>After SVS &amp; income tax</small></div>' +
        '<div class="salary-kpi"><span>Annual SVS Total</span><strong>' + fmt(totalSvs) + '</strong><small>' + (exemptNs ? 'Exempt ≤ €6,613.20 (NS)' : fmt(totalSvs / 4) + ' / quarter avg') + '</small></div>' +
        '<div class="salary-kpi"><span>Estimated Annual Net</span><strong>' + fmt(annualNet) + '</strong><small>From ' + fmt(profit) + ' pre-SVS profit</small></div>' +
        '</div>' +
        '<div class="salary-bar-wrap" aria-label="Profit breakdown">' +
        '<div class="salary-bar"><span class="salary-bar-net" style="width:' + netPct + '%"></span><span class="salary-bar-sv" style="width:' + svsPct + '%"></span><span class="salary-bar-tax" style="width:' + taxPct + '%"></span></div>' +
        '<div class="salary-bar-legend"><span><i class="salary-bar-net"></i>Net take-home ' + netPct + '%</span><span><i class="salary-bar-sv"></i>SVS ' + svsPct + '%</span><span><i class="salary-bar-tax"></i>Income tax ' + taxPct + '%</span></div>' +
        '</div>' +
        '<table class="salary-table"><thead><tr><th>Component (' + escapeHtml(year) + ' EPU Estimate)</th><th>Monthly avg</th><th>Annual</th></tr></thead><tbody>' +
        '<tr><td>Business profit before SVS</td><td>' + fmt(profit / 12) + '</td><td>' + fmt(profit) + '</td></tr>' +
        '<tr><td>SVS contributions (26.83% + €12.95/mo UV)</td><td>−' + fmt(totalSvs / 12) + '</td><td>−' + fmt(totalSvs) + '</td></tr>' +
        '<tr><td>Basic 15% <em>Grundfreibetrag</em> (tax-free, max €4,950)</td><td>' + fmt(grundfreibetrag / 12) + '</td><td>' + fmt(grundfreibetrag) + '</td></tr>' +
        '<tr><td>Estimated income tax (' + escapeHtml(year) + ' BMF brackets)</td><td>−' + fmt(tax / 12) + '</td><td>−' + fmt(tax) + '</td></tr>' +
        '<tr><td><strong>Estimated Net Take-Home</strong></td><td><strong>' + fmt(monthlyNet) + '</strong></td><td><strong>' + fmt(annualNet) + '</strong></td></tr>' +
        '<tr><td><em>Year 3 SVS Nachzahlung reserve vs. startup minimum</em></td><td><em>' + fmt(nachzahlungRisk / 12) + '</em></td><td><em>' + fmt(nachzahlungRisk) + '</em></td></tr>' +
        '</tbody></table>' +
        '<p class="salary-note"><strong>Estimate only:</strong> Models standard Austrian GSVG SVS rates (18.50% PV, 6.80% KV, 1.53% BV, €12.95/mo UV), the automatic 15% <em>Grundfreibetrag</em> up to €33,000 profit, and ' + escapeHtml(year) + ' BMF income tax brackets. Excludes WKO chamber dues, VAT (free ≤ €55,000 gross), investment-based <em>Gewinnfreibetrag</em>, and personal family/commuter credits. Always confirm exact filings with an Austrian <em>Steuerberater</em> or <a href="https://www.svs.at/" rel="noopener">SVS ↗</a>.</p>' +
        '</div>';
    }

    profitEl.addEventListener('input', render);
    if (yearEl) yearEl.addEventListener('change', render);
    if (typeEl) typeEl.addEventListener('change', render);
    render();
  }

  function setupPartnerLinks() {
    var partners = window.LIA_PARTNERS || {};
    document.querySelectorAll('[data-partner-key]').forEach(function (el) {
      var key = el.getAttribute('data-partner-key');
      var cfg = partners[key];
      if (cfg && cfg.affiliateUrl) {
        el.setAttribute('href', cfg.affiliateUrl);
        el.setAttribute('rel', 'sponsored nofollow noopener');
      } else if (cfg && cfg.officialUrl && (!el.getAttribute('href') || el.getAttribute('href') === '#')) {
        el.setAttribute('href', cfg.officialUrl);
      }
      el.addEventListener('click', function () {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'outbound_partner_click', {
            partner_key: key,
            partner_mode: (cfg && cfg.affiliateUrl) ? 'affiliate' : 'official'
          });
        }
      });
    });
  }

  function setupSiteSearch() {
    document.querySelectorAll('[data-site-search]').forEach(function(form){
      form.addEventListener('submit', function(event){
        var input = form.querySelector('input[name="search"]');
        if (!input || !input.value.trim()) { event.preventDefault(); input && input.focus(); }
      });
    });
  }

  if (prefersReducedMotion) {
    root.style.scrollBehavior = "auto";
  }

  renderHeader();
  renderFooter();
  setupNav();
  renderArticleLists();
  setupBlog();
  setupForms();
  setupTools();
  setupMovingChecklist();
  setupSalaryCalculator();
  setupRwrCalculator();
  setupSvsCalculator();
  setupPartnerLinks();
  setupBackToTop();
  setupToc();
  setupPersonaBuilder();
  setupSiteSearch();
  setupPrivacyConsent();
})();
