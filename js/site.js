(function () {
  const STORAGE_KEY = "dn-game-production-lang";
  const I18N = {
    ru: {
      title: "DN Game Production — игры",
      description: "Официальный сайт DN Game Production. Портфолио независимой игровой студии.",
      skip: "К содержимому",
      studio: "DN Game Production",
      langLabel: "Язык",
      heroTitle: "Создаём игровые миры.",
      heroText: "Независимая студия мобильных игр.",
      gamesTitle: "Игры",
      published: "Доступно в RuStore",
      publishedItch: "Доступно на itch.io",
      comingSoon: "Скоро",
      screenshots: "Галерея",
      portraitShots: "Портретные скриншоты",
      landscapeShots: "Альбомные скриншоты",
      privacy: "Политика конфиденциальности",
      privacySoon: "Политика конфиденциальности будет опубликована отдельно.",
      stores: "Магазины",
      openShot: "Открыть кадр",
      close: "Закрыть",
      back: "Все игры",
      contact: "Контакты",
      policies: "Политики конфиденциальности",
      ads: "app-ads.txt",
      copyright: "© 2026 DN Game Production",
      missing: "Игра не найдена."
    },
    en: {
      title: "DN Game Production — games",
      description: "Official site of DN Game Production. Portfolio of an independent game studio.",
      skip: "Skip to content",
      studio: "DN Game Production",
      langLabel: "Language",
      heroTitle: "We create game worlds.",
      heroText: "Independent mobile game studio.",
      gamesTitle: "Games",
      published: "Available on RuStore",
      publishedItch: "Available on itch.io",
      comingSoon: "Coming soon",
      screenshots: "Gallery",
      portraitShots: "Portrait screenshots",
      landscapeShots: "Landscape screenshots",
      privacy: "Privacy policy",
      privacySoon: "The privacy policy will be published separately.",
      stores: "Stores",
      openShot: "Open still",
      close: "Close",
      back: "All games",
      contact: "Contact",
      policies: "Privacy policies",
      ads: "app-ads.txt",
      copyright: "© 2026 DN Game Production",
      missing: "Game not found."
    }
  };

  const games = window.DN_GAMES || [];
  const root = document.body.getAttribute("data-root") || "";
  const pageGameId = document.body.getAttribute("data-game") || "";
  const catalog = document.getElementById("games");
  const gamePage = document.getElementById("game-page");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxClose = document.getElementById("lightbox-close");

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ru" || saved === "en") return saved;
    return navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "ru";
  }

  function t(lang, key) {
    return I18N[lang][key];
  }

  function asset(path) {
    return root + path;
  }

  function localized(value, lang) {
    if (value && typeof value === "object" && (value.ru || value.en)) {
      return value[lang] || value.ru || value.en;
    }
    return value;
  }

  function shotAlt(shot, lang) {
    return localized(shot.alt, lang);
  }

  function shotButton(shot, lang, wide) {
    const alt = shotAlt(shot, lang);
    return (
      '<button class="shot" type="button" data-full="' + asset(localized(shot.src, lang)) + '" data-alt="' + alt + '"' +
        (wide ? ' data-wide="true"' : "") +
        ' aria-label="' + t(lang, "openShot") + ": " + alt + '">' +
        '<img src="' + asset(localized(shot.src, lang)) + '" alt="' + alt + '" loading="lazy">' +
      "</button>"
    );
  }

  function renderGallery(game, lang) {
    if (Array.isArray(game.screenshots)) {
      const shots = game.screenshots.map(function (shot) {
        return shotButton(shot, lang, false);
      }).join("");
      return (
        '<section class="gallery" aria-labelledby="gallery-title">' +
          '<h2 id="gallery-title">' + t(lang, "screenshots") + "</h2>" +
          '<div class="shots">' + shots + "</div>" +
        "</section>"
      );
    }

    const portrait = ((game.screenshots.portrait || {})[lang] || []).map(function (shot) {
      return shotButton(shot, lang, false);
    }).join("");
    const landscape = ((game.screenshots.landscape || {})[lang] || []).map(function (shot) {
      return shotButton(shot, lang, true);
    }).join("");

    return (
      '<section class="gallery" aria-labelledby="gallery-title">' +
        '<h2 id="gallery-title">' + t(lang, "screenshots") + "</h2>" +
        '<div class="gallery-group">' +
          '<h3 id="gallery-portrait">' + t(lang, "portraitShots") + "</h3>" +
          '<div class="shots shots-portrait">' + portrait + "</div>" +
        "</div>" +
        '<div class="gallery-group">' +
          '<h3 id="gallery-landscape">' + t(lang, "landscapeShots") + "</h3>" +
          '<div class="shots shots-landscape">' + landscape + "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderStatus(game, lang, linkToStore = false) {
    const stores = game.stores || [];
    const published = game.status === "published";
    const itch = stores.find(function (store) { return store.id === "itch.io"; });
    const store = itch || (published && stores.find(function (item) { return item.id === "rustore"; }));
    const status = published ? "published" : "comingSoon";
    const label = t(lang, itch ? "publishedItch" : status);
    const content = linkToStore && store
      ? '<a class="text-link" href="' + store.url + '" rel="noopener noreferrer" target="_blank">' + label + "</a>"
      : label;
    return '<p class="status">' + content + "</p>";
  }

  function setMeta(lang, game) {
    document.documentElement.lang = lang;
    const title = game ? game.title[lang] + " — DN Game Production" : t(lang, "title");
    const description = game ? game.description[lang] : t(lang, "description");
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (desc) desc.setAttribute("content", description);
    if (ogTitle) ogTitle.setAttribute("content", title);
    if (ogDesc) ogDesc.setAttribute("content", description);
  }

  function renderCatalog(lang) {
    if (!catalog) return;
    catalog.innerHTML = games.map(function (game) {
      return (
        '<article class="card">' +
          '<a class="card-link" href="' + game.page + '">' +
            '<img class="card-cover" src="' + asset(localized(game.cover, lang)) + '" alt="' + game.coverAlt[lang] + '" width="1600" height="900">' +
            '<div class="card-body">' +
              "<h3>" + game.title[lang] + "</h3>" +
              '<p class="genre">' + game.genre[lang] + "</p>" +
              '<p class="summary">' + game.summary[lang] + "</p>" +
            "</div>" +
          "</a>" +
          renderStatus(game, lang, true) +
        "</article>"
      );
    }).join("");
  }

  function renderGame(lang) {
    if (!gamePage) return;
    const game = games.find(function (item) { return item.id === pageGameId; });
    if (!game) {
      gamePage.innerHTML = "<p>" + t(lang, "missing") + "</p>";
      return null;
    }

    const stores = (game.stores || []).map(function (store) {
      return '<a class="btn" href="' + store.url + '" rel="noopener noreferrer" target="_blank">' + store.label + "</a>";
    }).join("");
    const privacy = game.privacy
      ? '<a class="text-link" href="' + game.privacy[lang] + '">' + t(lang, "privacy") + "</a>"
      : '<p class="muted">' + t(lang, "privacySoon") + "</p>";
    const heading =
      renderStatus(game, lang) +
      "<h1>" + game.title[lang] + "</h1>" +
      '<p class="genre">' + game.genre[lang] + "</p>";
    const identity = game.icon
      ? '<div class="game-identity">' +
          '<img class="game-icon" src="' + asset(game.icon) + '" alt="' + localized(game.iconAlt, lang) + '" width="88" height="88">' +
          "<div>" + heading + "</div>" +
        "</div>"
      : heading;

    gamePage.innerHTML =
      '<p class="back"><a href="' + root + '">' + t(lang, "back") + "</a></p>" +
      '<img class="game-cover" src="' + asset(localized(game.cover, lang)) + '" alt="' + game.coverAlt[lang] + '" width="1600" height="900">' +
      '<div class="game-head">' +
        identity +
        '<p class="lead">' + game.description[lang] + "</p>" +
        '<p class="platforms">' + game.platforms.join(" · ") + "</p>" +
        '<div class="game-actions">' + stores + privacy + "</div>" +
      "</div>" +
      renderGallery(game, lang);

    return game;
  }

  function applyLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = t(lang, node.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      const active = button.getAttribute("data-lang") === lang;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderCatalog(lang);
    const game = renderGame(lang);
    setMeta(lang, game);
    if (lightboxClose) lightboxClose.setAttribute("aria-label", t(lang, "close"));
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLang(button.getAttribute("data-lang"));
    });
  });

  document.addEventListener("click", function (event) {
    const button = event.target.closest(".shot");
    if (!button || !lightbox) return;
    lightboxImage.src = button.getAttribute("data-full");
    lightboxImage.alt = button.getAttribute("data-alt");
    lightboxImage.classList.toggle("is-wide", button.getAttribute("data-wide") === "true");
    lightboxImage.hidden = false;
    lightbox.hidden = false;
    lightboxClose.focus();
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImage.hidden = true;
    lightboxImage.removeAttribute("src");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  applyLang(detectLang());
})();
