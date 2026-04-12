// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.laverteforet.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.laverteforet.com/","title_tag":"Private Coaching Wiltshire & Stress Management | La Verte Forêt","meta_description":"Private Coaching Wiltshire for clear thinking, stress management and clarity in decision-making. Structured support for professionals under pressure seeking mental relief coaching."},{"page_url":"https://www.laverteforet.com/about-me","title_tag":"Structured Support Wiltshire & Clear Thinking | La Verte Forêt","meta_description":"Structured Support Wiltshire for professionals under pressure. Clear thinking support and sustainable decision-making grounded in 25+ years of leadership experience."},{"page_url":"https://www.laverteforet.com/workwithme","title_tag":"Thinking Space Coaching & Mental Relief | La Verte Forêt","meta_description":"Thinking Space Coaching and Mental Relief Coaching for professionals. Clear thinking support for stress management and clarity in decision-making at work and at home."},{"page_url":"https://www.laverteforet.com/thekindthoughtproject","title_tag":"Clear Thinking Support & Kind Thought Project | La Verte Forêt","meta_description":"Clear Thinking Support and sustainable decision-making in a free community initiative. Gentle, structured spaces to reduce pressure and support wellbeing at work and in life."},{"page_url":"https://www.laverteforet.com/blog","title_tag":"Mental Relief Coaching & Clarity in Decision-Making | La Verte Forêt","meta_description":"Articles on mental relief coaching, clarity in decision-making and stress management Wiltshire. Explore techniques for clear thinking support and sustainable responsibility."},{"page_url":"https://www.laverteforet.com/copy-of-work-with-me","title_tag":"Private Coaching Wiltshire & Thinking Space | La Verte Forêt","meta_description":"Private Coaching Wiltshire with monthly access or single sessions. Structured support Wiltshire for professionals needing thinking space coaching and sustainable decision-making."},{"page_url":"https://www.laverteforet.com/contact","title_tag":"Professional Coaching Wiltshire | Contact La Verte Forêt","meta_description":"Professional Coaching Wiltshire for clear thinking and stress management. Contact La Verte Forêt to arrange private coaching sessions online or in person in Salisbury Wiltshire."}],"keywords":["Private Coaching Wiltshire","Structured Support Wiltshire","Clarity in Decision-Making","Mental Relief Coaching","Stress Management Wiltshire","Thinking Space Coaching","Sustainable Decision-Making","Professional Coaching Wiltshire","Clear Thinking Support","Responsibility Coaching Wiltshire"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.laverteforet.com/#localbusiness",
  "name": "La Verte Forêt",
  "url": "https://www.laverteforet.com/",
  "description": "La Verte Forêt is a private coaching practice offering structured, personalised support for clearer thinking, better decisions, and a healthier relationship with stress at work and in daily life.",
  "image": [
    "https://static.wixstatic.com/media/nsplsh_8279f0baf7974695b303dfe55659b8e9%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/nsplsh_8279f0baf7974695b303dfe55659b8e9%7Emv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/nsplsh_8279f0baf7974695b303dfe55659b8e9%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/nsplsh_8279f0baf7974695b303dfe55659b8e9%7Emv2.jpg",
  "foundingDate": "2024",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "GB",
    "addressRegion": "Wiltshire"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Wiltshire"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Private Coaching Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Private Coaching — Monthly Access",
        "description": "Ongoing private coaching access for professionals who want continuity, discretion, and a dedicated thinking partner when pressure or responsibility is ongoing.",
        "price": "450.00",
        "priceCurrency": "GBP"
      },
      {
        "@type": "Offer",
        "name": "Private Coaching Session",
        "description": "A focused, confidential coaching session for professionals who need clarity, perspective, or space to think through something specific.",
        "price": "110.00",
        "priceCurrency": "GBP"
      }
    ]
  },
  "sameAs": [
    "https://www.linkedin.com"
  ],
  "makesOffer": [
    {
      "@type": "Service",
      "name": "Decision-focused private coaching",
      "description": "Structured, decision-focused coaching for professionals who carry responsibility and make decisions that matter, helping restore clearer thinking and sound judgment at work and at home."
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "url": "https://www.laverteforet.com/contact"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
