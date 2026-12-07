/**
 * HAVEN ESTATES — Property Details Page Controller
 * Renders property metrics, interactive gallery, accessible lightbox,
 * validated enquiry form, similar listings, and shared navigation chrome.
 */

(function () {
  'use strict';

  var dataApi = window.HavenData;
  if (!dataApi) return;

  var escapeHtml = dataApi.escapeHtml;

  function updateSavedCountUI() {
    var badge = document.getElementById('nav-saved-count');
    if (badge) {
      badge.textContent = String(dataApi.getFavourites().length);
    }
  }

  function initSharedChrome() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    var header = document.getElementById('site-header');
    var backToTop = document.getElementById('back-to-top');

    function handleScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 380);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Mobile hamburger menu
    var navToggle = document.getElementById('nav-toggle');
    var navMenu = document.getElementById('nav-menu');
    if (navToggle && navMenu) {
      function closeMenu() {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      }

      navToggle.addEventListener('click', function () {
        var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        navMenu.classList.toggle('is-open', !isOpen);
        document.body.style.overflow = isOpen ? '' : 'hidden';
      });

      navMenu.addEventListener('click', function (e) {
        if (e.target.closest('a')) closeMenu();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
          closeMenu();
          navToggle.focus();
        }
      });
    }

    updateSavedCountUI();
  }

  function getSimilarProperties(target) {
    return dataApi.properties
      .filter(function (p) { return p.id !== target.id; })
      .map(function (p) {
        var score = 0;
        if (p.listingType === target.listingType) score += 5;
        if (p.propertyType === target.propertyType) score += 3;
        if (p.areaTag === target.areaTag) score += 2;
        if (target.price > 0 && p.listingType === target.listingType) {
          var ratio = Math.abs(p.price - target.price) / target.price;
          if (ratio <= 0.45) score += 2;
        }
        return { prop: p, score: score };
      })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return Math.abs(a.prop.price - target.price) - Math.abs(b.prop.price - target.price);
      })
      .slice(0, 3)
      .map(function (item) { return item.prop; });
  }

  function renderNotFound(root) {
    document.title = 'Property Not Found | HAVEN / ESTATES';
    root.innerHTML =
      '<section class="band band--soft">' +
        '<div class="container">' +
          '<div class="empty-state">' +
            '<h3>Requested property listing was not found</h3>' +
            '<p>The listing identifier in the URL does not match any of our 12 demonstration properties. Return to the spatial explorer to browse sample homes and spaces.</p>' +
            '<a href="index.html#discover" class="btn btn--primary">Return to Discovery</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function initLightbox(gallery) {
    var lightbox = document.getElementById('gallery-lightbox');
    var imgEl = document.getElementById('lightbox-image');
    var captionEl = document.getElementById('lightbox-caption');
    var counterEl = document.getElementById('lightbox-counter');
    var thumbsWrap = document.getElementById('lightbox-thumbs');
    var liveEl = document.getElementById('lightbox-live');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (!lightbox || !gallery || !gallery.length) return;

    var currentIndex = 0;
    var lastFocused = null;
    var bgRegions = [
      document.getElementById('site-header'),
      document.getElementById('main-content'),
      document.querySelector('.site-footer')
    ].filter(Boolean);

    if (thumbsWrap) {
      thumbsWrap.innerHTML = gallery.map(function (item, idx) {
        return (
          '<button type="button" class="lightbox__thumb" data-lightbox-thumb="' + idx + '" aria-label="View photo ' + (idx + 1) + ': ' + escapeHtml(item.caption || item.alt) + '">' +
            '<img src="' + escapeHtml(item.src) + '" alt="" width="96" height="64">' +
          '</button>'
        );
      }).join('');
    }

    function setBackgroundInert(state) {
      bgRegions.forEach(function (el) {
        if (state) {
          el.setAttribute('aria-hidden', 'true');
          el.inert = true;
        } else {
          el.removeAttribute('aria-hidden');
          el.inert = false;
        }
      });
    }

    function showSlide(index) {
      currentIndex = (index + gallery.length) % gallery.length;
      var item = gallery[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      captionEl.textContent = item.caption || item.alt;
      counterEl.textContent = (currentIndex + 1) + ' / ' + gallery.length;
      if (liveEl) {
        liveEl.textContent = 'Photo ' + (currentIndex + 1) + ' of ' + gallery.length + ': ' + (item.caption || item.alt);
      }
      if (thumbsWrap) {
        thumbsWrap.querySelectorAll('[data-lightbox-thumb]').forEach(function (btn, idx) {
          var active = idx === currentIndex;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-current', active ? 'true' : 'false');
        });
      }
    }

    function getLightboxFocusables() {
      return Array.prototype.slice.call(
        lightbox.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return !el.hidden && el.offsetParent !== null;
      });
    }

    function openLightbox(index, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      showSlide(index);
      lightbox.hidden = false;
      void lightbox.offsetWidth;
      lightbox.classList.add('is-open');
      setBackgroundInert(true);
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!lightbox.classList.contains('is-open')) return;
      lightbox.classList.remove('is-open');
      setBackgroundInert(false);
      document.body.style.overflow = '';
      setTimeout(function () {
        if (!lightbox.classList.contains('is-open')) {
          lightbox.hidden = true;
        }
      }, 200);
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.querySelectorAll('[data-gallery-index]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var idx = parseInt(trigger.getAttribute('data-gallery-index'), 10) || 0;
        openLightbox(idx, trigger);
      });
    });

    if (thumbsWrap) {
      thumbsWrap.addEventListener('click', function (e) {
        var thumbBtn = e.target.closest('[data-lightbox-thumb]');
        if (!thumbBtn) return;
        var idx = parseInt(thumbBtn.getAttribute('data-lightbox-thumb'), 10) || 0;
        showSlide(idx);
      });
    }

    prevBtn.addEventListener('click', function () { showSlide(currentIndex - 1); });
    nextBtn.addEventListener('click', function () { showSlide(currentIndex + 1); });
    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showSlide(currentIndex + 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        showSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        showSlide(gallery.length - 1);
      } else if (e.key === 'Tab') {
        var focusables = getLightboxFocusables();
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (!lightbox.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initEnquiryForm(property) {
    var form = document.getElementById('detail-enquiry-form');
    var successBox = document.getElementById('detail-enquiry-success');
    var successText = document.getElementById('detail-enquiry-success-text');
    var resetBtn = document.getElementById('detail-enquiry-reset');

    if (!form) return;

    function setFieldError(inputId, errorId, message) {
      var input = document.getElementById(inputId);
      var err = document.getElementById(errorId);
      if (input) {
        input.classList.toggle('is-invalid', Boolean(message));
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
      }
      if (err) err.textContent = message || '';
    }

    function validate() {
      var name = document.getElementById('detail-name').value.trim();
      var email = document.getElementById('detail-email').value.trim();
      var phone = document.getElementById('detail-phone').value.trim();
      var msg = document.getElementById('detail-message').value.trim();

      var valid = true;
      var firstInvalid = null;

      if (name.length < 2) {
        setFieldError('detail-name', 'error-detail-name', 'Please enter your full name.');
        valid = false;
        firstInvalid = firstInvalid || 'detail-name';
      } else {
        setFieldError('detail-name', 'error-detail-name', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError('detail-email', 'error-detail-email', 'Please enter a valid email address.');
        valid = false;
        firstInvalid = firstInvalid || 'detail-email';
      } else {
        setFieldError('detail-email', 'error-detail-email', '');
      }

      var digits = phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        setFieldError('detail-phone', 'error-detail-phone', 'Please enter a valid 10-digit phone number.');
        valid = false;
        firstInvalid = firstInvalid || 'detail-phone';
      } else {
        setFieldError('detail-phone', 'error-detail-phone', '');
      }

      if (msg.length < 10) {
        setFieldError('detail-message', 'error-detail-message', 'Please enter a brief message (at least 10 characters).');
        valid = false;
        firstInvalid = firstInvalid || 'detail-message';
      } else {
        setFieldError('detail-message', 'error-detail-message', '');
      }

      if (!valid && firstInvalid) {
        document.getElementById(firstInvalid).focus();
      }
      return valid;
    }

    form.addEventListener('input', function (e) {
      if (e.target && e.target.id) {
        setFieldError(e.target.id, 'error-' + e.target.id, '');
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var visitorName = document.getElementById('detail-name').value.trim();
      var enquiryTypeEl = document.getElementById('detail-enquiry-type');
      var visitSlotEl = document.getElementById('detail-visit-slot');
      var enquiryType = enquiryTypeEl ? enquiryTypeEl.value : 'Property Enquiry';
      var visitSlot = visitSlotEl ? visitSlotEl.value : 'Flexible';

      successText.textContent =
        'Thank you, ' + visitorName + '. Your "' + enquiryType + '" request (' + visitSlot + ') for "' +
        property.title + '" passed client-side validation. Because Haven Estates is a static portfolio project, no enquiry was sent to an agency.';
      form.hidden = true;
      successBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        document.getElementById('detail-message').value =
          'I would like to request more details about "' + property.title + '" in ' + property.location + ' (Demo Enquiry).';
        successBox.hidden = true;
        form.hidden = false;
      });
    }
  }

  function setMetaAttr(selector, attr, val) {
    var el = document.querySelector(selector);
    if (el && val) el.setAttribute(attr, val);
  }

  function renderPropertyDetail(root, property) {
    var pageTitle = property.title + ' in ' + property.areaTag + ' | HAVEN ESTATES';
    var pageUrl = dataApi.SITE_BASE_URL + 'property.html?id=' + encodeURIComponent(property.id);
    var absImg = dataApi.SITE_BASE_URL + property.image;

    document.title = pageTitle;
    setMetaAttr('meta[name="description"]', 'content', property.summary);
    setMetaAttr('meta[property="og:title"]', 'content', pageTitle);
    setMetaAttr('meta[property="og:description"]', 'content', property.summary);
    setMetaAttr('meta[property="og:image"]', 'content', absImg);
    setMetaAttr('meta[property="og:url"]', 'content', pageUrl);
    setMetaAttr('meta[name="twitter:title"]', 'content', pageTitle);
    setMetaAttr('meta[name="twitter:description"]', 'content', property.summary);
    setMetaAttr('meta[name="twitter:image"]', 'content', absImg);
    setMetaAttr('link[rel="canonical"]', 'href', pageUrl);

    var saved = dataApi.isFavourite(property.id);
    var compared = dataApi.isCompared(property.id);
    var whatsappUrl = dataApi.buildWhatsAppUrl(property);
    var priceText = property.priceDisplay || dataApi.formatINR(property.price, property.listingType);
    var bedsText = property.bedrooms > 0 ? property.bedrooms + ' Bedrooms' : property.bedroomsLabel;
    var gallery = property.gallery && property.gallery.length ? property.gallery : [
      { src: property.image, alt: property.imageAlt, caption: property.title }
    ];
    var mainPhoto = gallery[0];
    var thumbs = gallery.slice(1, 4);
    var similar = getSimilarProperties(property);

    root.innerHTML =
      '<div class="dossier-topbar">' +
        '<div class="container dossier-topbar__row">' +
          '<nav class="breadcrumb" aria-label="Breadcrumb">' +
            '<a href="index.html#home">Home</a>' +
            '<span aria-hidden="true">/</span>' +
            '<a href="index.html#discover">Discover</a>' +
            '<span aria-hidden="true">/</span>' +
            '<span aria-current="page">' + escapeHtml(property.id.toUpperCase()) + ' · ' + escapeHtml(property.title) + '</span>' +
          '</nav>' +
          '<a href="index.html#discover" class="btn btn--outline btn--sm">' +
            '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
              '<path d="M19 12H5m6 6-6-6 6-6"/>' +
            '</svg>' +
            '<span>Back to Discovery</span>' +
          '</a>' +
        '</div>' +
      '</div>' +

      '<section class="dossier-gallery-band" aria-label="Property architectural photography">' +
        '<div class="container">' +
          '<div class="detail-gallery">' +
            '<div class="detail-gallery__main">' +
              '<button type="button" class="gallery-trigger" data-gallery-index="0" aria-label="Open full photo gallery: ' + escapeHtml(mainPhoto.caption || mainPhoto.alt) + '">' +
                '<img src="' + escapeHtml(mainPhoto.src) + '" alt="' + escapeHtml(mainPhoto.alt) + '" fetchpriority="high" decoding="async" width="1200" height="800">' +
                '<span class="gallery-trigger__pill">' +
                  '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                    '<rect x="3" y="3" width="18" height="18" rx="2"/>' +
                    '<circle cx="8.5" cy="8.5" r="1.5"/>' +
                    '<path d="m21 15-5-5-9 9"/>' +
                  '</svg>' +
                  '<span>View Gallery (' + gallery.length + ' Photos)</span>' +
                '</span>' +
              '</button>' +
            '</div>' +
            '<div class="detail-gallery__thumbs">' +
              thumbs.map(function (item, idx) {
                return (
                  '<button type="button" class="gallery-trigger" data-gallery-index="' + (idx + 1) + '" aria-label="Enlarge photo ' + (idx + 2) + ': ' + escapeHtml(item.caption || item.alt) + '">' +
                    '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt) + '" loading="lazy" decoding="async" width="600" height="400">' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="detail-header">' +
        '<div class="container">' +
          '<div class="detail-header__grid">' +
            '<div>' +
              '<div class="detail-header__badges">' +
                '<span class="badge badge--' + property.listingType.toLowerCase() + '">' + escapeHtml(property.listingType) + '</span>' +
                '<span class="badge badge--rent">' + escapeHtml(property.propertyType) + '</span>' +
                (property.featured ? '<span class="badge badge--featured">Curated</span>' : '') +
              '</div>' +
              '<h1 class="detail-header__title">' + escapeHtml(property.title) + '</h1>' +
              '<p class="detail-header__location">' + escapeHtml(property.location) + ' · Dossier ' + escapeHtml(property.id.toUpperCase()) + '</p>' +
            '</div>' +

            '<div class="detail-header__right">' +
              '<div class="detail-header__price">' + escapeHtml(priceText) + '</div>' +
              '<div class="detail-header__actions">' +
                '<a href="' + escapeHtml(whatsappUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm" id="detail-whatsapp-btn">' +
                  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">' +
                    '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' +
                  '</svg>' +
                  '<span>WhatsApp Enquiry</span>' +
                '</a>' +
                '<button type="button" class="btn btn--outline btn--sm" id="detail-fav-btn" data-fav-id="' + escapeHtml(property.id) + '" aria-pressed="' + (saved ? 'true' : 'false') + '">' +
                  '<svg viewBox="0 0 24 24" width="16" height="16" fill="' + (saved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
                    '<path d="M12 21s-6.716-4.35-9.193-8.19C.987 9.99 2.094 6.2 5.44 5.21c2.09-.62 4.356.16 5.718 1.84.316.39.566.79.842 1.15.276-.36.526-.76.842-1.15 1.362-1.68 3.628-2.46 5.718-1.84 3.346.99 4.453 4.78 2.633 7.6C18.716 16.65 12 21 12 21z"/>' +
                  '</svg>' +
                  '<span>' + (saved ? 'Saved to Favourites' : 'Save Property') + '</span>' +
                '</button>' +
                '<button type="button" class="btn btn--outline btn--sm' + (compared ? ' is-active' : '') + '" id="detail-compare-btn" data-compare-id="' + escapeHtml(property.id) + '" aria-pressed="' + (compared ? 'true' : 'false') + '">' +
                  '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
                    '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>' +
                  '</svg>' +
                  '<span>' + (compared ? 'Added to Compare' : 'Compare') + '</span>' +
                '</button>' +
                '<button type="button" class="btn btn--outline btn--sm" id="copy-link-btn">Copy Link</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="container">' +
        '<div class="detail-layout">' +
          '<div class="detail-main">' +
            '<div class="form-card__demo-banner" role="note">' +
              '<strong>Demonstration Dossier:</strong> Specifications, floor plan schematic, pricing, and neighbourhood context are fictional sample content for portfolio display.' +
            '</div>' +

            '<div class="detail-specs-strip" aria-label="Key property specifications">' +
              '<div class="detail-spec"><span class="detail-spec__label">Configuration</span><span class="detail-spec__value">' + escapeHtml(bedsText) + '</span></div>' +
              '<div class="detail-spec"><span class="detail-spec__label">Bathrooms</span><span class="detail-spec__value">' + escapeHtml(String(property.bathrooms)) + ' Baths</span></div>' +
              '<div class="detail-spec"><span class="detail-spec__label">Built-up Area</span><span class="detail-spec__value">' + escapeHtml(property.areaSqFt.toLocaleString('en-IN')) + ' sq ft</span></div>' +
              '<div class="detail-spec"><span class="detail-spec__label">Property Type</span><span class="detail-spec__value">' + escapeHtml(property.propertyType) + '</span></div>' +
              '<div class="detail-spec"><span class="detail-spec__label">Furnishing</span><span class="detail-spec__value">' + escapeHtml(property.furnishing) + '</span></div>' +
              '<div class="detail-spec"><span class="detail-spec__label">Availability</span><span class="detail-spec__value">' + escapeHtml(property.possession) + '</span></div>' +
            '</div>' +

            '<div class="detail-block">' +
              '<h2>Architectural Overview</h2>' +
              '<div class="detail-prose">' +
                property.description.map(function (para) {
                  return '<p>' + escapeHtml(para) + '</p>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="detail-block">' +
              '<h2>Illustrative Floor Plan Schematic</h2>' +
              '<div class="floorplan-box">' +
                dataApi.renderFloorPlanSvg(property) +
                '<p class="floorplan-caption">Illustrative conceptual zoning schematic only — not an engineered architectural blueprint or to-scale plan.</p>' +
              '</div>' +
            '</div>' +

            '<div class="detail-block">' +
              '<h2>Key Features</h2>' +
              '<ul class="highlights-list">' +
                property.highlights.map(function (h) {
                  return (
                    '<li>' +
                      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>' +
                      '<span>' + escapeHtml(h) + '</span>' +
                    '</li>'
                  );
                }).join('') +
              '</ul>' +
            '</div>' +

            '<div class="detail-block">' +
              '<h2>Amenities</h2>' +
              '<ul class="amenities-grid">' +
                property.amenities.map(function (a) {
                  return (
                    '<li class="amenity-item">' +
                      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>' +
                      '<span>' + escapeHtml(a) + '</span>' +
                    '</li>'
                  );
                }).join('') +
              '</ul>' +
            '</div>' +

            '<div class="detail-block">' +
              '<h2>Neighbourhood Context (Illustrative)</h2>' +
              '<p style="font-size:0.86rem;color:var(--color-muted-dark);margin-bottom:1rem;">Qualitative sample surroundings for ' + escapeHtml(property.areaTag) + ' — no exact distances claimed.</p>' +
              '<ul class="landmarks-list">' +
                property.nearbyLandmarks.map(function (lm) {
                  return (
                    '<li class="landmark-card">' +
                      '<span>' + escapeHtml(lm.name) + '</span>' +
                      '<span class="landmark-card__dist">' + escapeHtml(lm.distance) + '</span>' +
                    '</li>'
                  );
                }).join('') +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<aside class="detail-sidebar">' +
            '<div class="desk-panel">' +
              '<div class="desk-panel__head">' +
                '<span class="kicker">Contextual Enquiry</span>' +
                '<h3>Enquire About This Property</h3>' +
                '<p>Frontend demo form — validates locally without transmitting data to an agency.</p>' +
              '</div>' +

              '<div class="sidebar-quick-actions">' +
                '<a href="' + escapeHtml(whatsappUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--full" id="sidebar-whatsapp-btn">' +
                  '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">' +
                    '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' +
                  '</svg>' +
                  '<span>WhatsApp (Demo Number)</span>' +
                '</a>' +
                '<p class="whatsapp-demo-note">Placeholder +91 79 4000 0000 (replaceable in js/properties.js).</p>' +
                (property.listingType === 'Buy'
                  ? '<a href="index.html?calcPrice=' + encodeURIComponent(String(property.price)) + '#mortgage-calculator" class="btn btn--outline btn--sm btn--full">Estimate Monthly EMI</a>'
                  : '') +
              '</div>' +

              '<form id="detail-enquiry-form" class="form-grid" novalidate>' +
                '<div class="form-field form-grid--full">' +
                  '<label for="detail-property-ref" class="form-field__label">Property Reference</label>' +
                  '<input type="text" id="detail-property-ref" class="form-control" value="' + escapeHtml(property.id.toUpperCase() + ' · ' + property.title) + '" readonly>' +
                '</div>' +

                '<div class="form-field form-grid--full">' +
                  '<label for="detail-enquiry-type" class="form-field__label">Enquiry Type</label>' +
                  '<select id="detail-enquiry-type" class="form-control">' +
                    '<option value="Schedule Site Visit">Schedule Site Visit</option>' +
                    '<option value="Request Brochure &amp; Floorplan">Request Brochure &amp; Floorplan</option>' +
                    '<option value="Request Call Back">Request Call Back</option>' +
                    '<option value="Video Walkthrough">Video Walkthrough</option>' +
                  '</select>' +
                '</div>' +

                '<div class="form-field form-grid--full">' +
                  '<label for="detail-visit-slot" class="form-field__label">Preferred Time</label>' +
                  '<select id="detail-visit-slot" class="form-control">' +
                    '<option value="Morning (10 AM – 1 PM)">Morning (10 AM – 1 PM)</option>' +
                    '<option value="Afternoon (1 PM – 4 PM)">Afternoon (1 PM – 4 PM)</option>' +
                    '<option value="Evening (4 PM – 7 PM)">Evening (4 PM – 7 PM)</option>' +
                  '</select>' +
                '</div>' +

                '<div class="form-field form-grid--full">' +
                  '<label for="detail-name" class="form-field__label">Full Name *</label>' +
                  '<input type="text" id="detail-name" class="form-control" placeholder="Your full name" required>' +
                  '<span class="field-error" id="error-detail-name" role="alert"></span>' +
                '</div>' +

                '<div class="form-field form-grid--full">' +
                  '<label for="detail-email" class="form-field__label">Email Address *</label>' +
                  '<input type="email" id="detail-email" class="form-control" placeholder="name@example.com" required>' +
                  '<span class="field-error" id="error-detail-email" role="alert"></span>' +
                '</div>' +

                '<div class="form-field form-grid--full">' +
                  '<label for="detail-phone" class="form-field__label">Phone Number *</label>' +
                  '<input type="tel" id="detail-phone" class="form-control" placeholder="+91 98000 00000" required>' +
                  '<span class="field-error" id="error-detail-phone" role="alert"></span>' +
                '</div>' +

                '<div class="form-field form-grid--full">' +
                  '<label for="detail-message" class="form-field__label">Message *</label>' +
                  '<textarea id="detail-message" class="form-control" required>I would like to request more details about "' + escapeHtml(property.title) + '" in ' + escapeHtml(property.location) + ' (Demo Enquiry).</textarea>' +
                  '<span class="field-error" id="error-detail-message" role="alert"></span>' +
                '</div>' +

                '<div class="form-grid--full">' +
                  '<button type="submit" class="btn btn--primary btn--full">Submit Demo Enquiry</button>' +
                '</div>' +
              '</form>' +

              '<div class="form-success" id="detail-enquiry-success" hidden>' +
                '<h3>Demo Enquiry Validated</h3>' +
                '<p id="detail-enquiry-success-text"></p>' +
                '<button type="button" class="btn btn--outline btn--sm" id="detail-enquiry-reset">Send Another Demo Enquiry</button>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>' +

      '<section class="band band--stone" aria-label="Similar properties">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<span class="kicker">Curated Recommendations</span>' +
              '<h2 class="section-title">Similar Properties</h2>' +
            '</div>' +
            '<div class="section-head__meta">' +
              '<a href="index.html#discover" class="btn btn--outline btn--sm">View All Listings</a>' +
            '</div>' +
          '</div>' +
          '<div class="property-grid" id="similar-grid">' +
            similar.map(function (item, idx) {
              return dataApi.renderPropertyCard(item, { index: idx });
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>';

    // Bind detail-page favourite button
    var detailFavBtn = document.getElementById('detail-fav-btn');
    if (detailFavBtn) {
      detailFavBtn.addEventListener('click', function () {
        var res = dataApi.toggleFavourite(property.id);
        detailFavBtn.setAttribute('aria-pressed', res.active ? 'true' : 'false');
        var svg = detailFavBtn.querySelector('svg');
        var span = detailFavBtn.querySelector('span');
        if (svg) svg.setAttribute('fill', res.active ? 'currentColor' : 'none');
        if (span) span.textContent = res.active ? 'Saved to Favourites' : 'Save Property';
        updateSavedCountUI();
      });
    }

    // Bind card favourite buttons in Similar Properties
    var similarGrid = document.getElementById('similar-grid');
    if (similarGrid) {
      similarGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-fav-id]');
        if (!btn) return;
        var id = btn.getAttribute('data-fav-id');
        var res = dataApi.toggleFavourite(id);
        btn.classList.toggle('is-active', res.active);
        btn.setAttribute('aria-pressed', res.active ? 'true' : 'false');
        updateSavedCountUI();
      });
    }

    // Copy link button
    var copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(function () {
            copyBtn.textContent = 'Link Copied';
            setTimeout(function () { copyBtn.textContent = 'Copy Link'; }, 2000);
          });
        } else {
          copyBtn.textContent = 'URL Ready in Address Bar';
          setTimeout(function () { copyBtn.textContent = 'Copy Link'; }, 2000);
        }
      });
    }

    initLightbox(gallery);
    initEnquiryForm(property);
    if (window.HavenCompare && typeof window.HavenCompare.refresh === 'function') {
      window.HavenCompare.refresh();
    }
    if (typeof dataApi.bindImageFallbacks === 'function') {
      dataApi.bindImageFallbacks(document);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSharedChrome();
    var root = document.getElementById('property-detail-root');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get('id') || 'he-01';
    var property = dataApi.getPropertyById(id);

    if (!property) {
      renderNotFound(root);
      return;
    }

    renderPropertyDetail(root, property);
  });
})();
