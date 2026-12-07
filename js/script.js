/**
 * HAVEN ESTATES — Homepage Application Script
 * Handles navigation, property search & filtering, sorting, Load More,
 * localStorage favourites, form validation, scroll reveals, and utilities.
 */

(function () {
  'use strict';

  var dataApi = window.HavenData;
  if (!dataApi) return;

  var PAGE_SIZE = 6;

  var BUDGET_PRESETS = {
    all: {
      min: [
        { value: '', label: 'No Minimum' },
        { value: '40000', label: '₹40,000 (Rent)' },
        { value: '100000', label: '₹1,00,000 (Rent)' },
        { value: '5000000', label: '₹50 Lac' },
        { value: '10000000', label: '₹1 Cr' },
        { value: '25000000', label: '₹2.5 Cr' },
        { value: '50000000', label: '₹5 Cr' }
      ],
      max: [
        { value: '', label: 'No Maximum' },
        { value: '100000', label: '₹1,00,000 (Rent)' },
        { value: '200000', label: '₹2,00,000 (Rent)' },
        { value: '15000000', label: '₹1.5 Cr' },
        { value: '30000000', label: '₹3 Cr' },
        { value: '50000000', label: '₹5 Cr' },
        { value: '75000000', label: '₹7.5 Cr' },
        { value: '100000000', label: '₹10 Cr' }
      ]
    },
    Buy: {
      min: [
        { value: '', label: 'No Minimum' },
        { value: '5000000', label: '₹50 Lac' },
        { value: '10000000', label: '₹1 Cr' },
        { value: '20000000', label: '₹2 Cr' },
        { value: '35000000', label: '₹3.5 Cr' },
        { value: '50000000', label: '₹5 Cr' },
        { value: '75000000', label: '₹7.5 Cr' }
      ],
      max: [
        { value: '', label: 'No Maximum' },
        { value: '15000000', label: '₹1.5 Cr' },
        { value: '25000000', label: '₹2.5 Cr' },
        { value: '45000000', label: '₹4.5 Cr' },
        { value: '65000000', label: '₹6.5 Cr' },
        { value: '100000000', label: '₹10 Cr' }
      ]
    },
    Rent: {
      min: [
        { value: '', label: 'No Minimum' },
        { value: '30000', label: '₹30,000 / mo' },
        { value: '50000', label: '₹50,000 / mo' },
        { value: '75000', label: '₹75,000 / mo' },
        { value: '100000', label: '₹1,00,000 / mo' },
        { value: '150000', label: '₹1,50,000 / mo' }
      ],
      max: [
        { value: '', label: 'No Maximum' },
        { value: '60000', label: '₹60,000 / mo' },
        { value: '100000', label: '₹1,00,000 / mo' },
        { value: '150000', label: '₹1,50,000 / mo' },
        { value: '200000', label: '₹2,00,000 / mo' },
        { value: '300000', label: '₹3,00,000 / mo' }
      ]
    }
  };

  var state = {
    location: '',
    listingType: 'all',
    propertyType: 'all',
    minBudget: '',
    maxBudget: '',
    bedrooms: 'all',
    sort: 'newest',
    savedOnly: false,
    visibleCount: PAGE_SIZE
  };

  var els = {};

  function cacheElements() {
    els.header = document.getElementById('site-header');
    els.navToggle = document.getElementById('nav-toggle');
    els.navMenu = document.getElementById('nav-menu');
    els.navSavedBtn = document.getElementById('nav-saved-btn');
    els.navSavedCount = document.getElementById('nav-saved-count');
    els.pillSavedCount = document.getElementById('pill-saved-count');

    els.searchForm = document.getElementById('property-search-form');
    els.location = document.getElementById('filter-location');
    els.listingType = document.getElementById('filter-listing-type');
    els.propertyType = document.getElementById('filter-property-type');
    els.bedrooms = document.getElementById('filter-bedrooms');
    els.minBudget = document.getElementById('filter-min-budget');
    els.maxBudget = document.getElementById('filter-max-budget');
    els.clearFiltersBtn = document.getElementById('clear-filters-btn');
    els.searchSummary = document.getElementById('search-summary');

    els.featuredGrid = document.getElementById('featured-grid');
    els.propertiesGrid = document.getElementById('properties-grid');
    els.resultsCount = document.getElementById('results-count');
    els.sortSelect = document.getElementById('sort-select');
    els.emptyState = document.getElementById('empty-state');
    els.emptyStateMessage = document.getElementById('empty-state-message');
    els.emptyResetBtn = document.getElementById('empty-reset-btn');
    els.loadMoreWrap = document.getElementById('load-more-wrap');
    els.loadMoreBtn = document.getElementById('load-more-btn');
    els.loadMoreMeta = document.getElementById('load-more-meta');
    els.backToTop = document.getElementById('back-to-top');
    els.contactPropertySelect = document.getElementById('contact-property');
  }

  function populateBudgetSelects(listingMode, preserveSelection) {
    var mode = BUDGET_PRESETS[listingMode] ? listingMode : 'all';
    var preset = BUDGET_PRESETS[mode];
    var prevMin = preserveSelection ? els.minBudget.value : '';
    var prevMax = preserveSelection ? els.maxBudget.value : '';

    els.minBudget.innerHTML = preset.min.map(function (opt) {
      return '<option value="' + opt.value + '">' + opt.label + '</option>';
    }).join('');
    els.maxBudget.innerHTML = preset.max.map(function (opt) {
      return '<option value="' + opt.value + '">' + opt.label + '</option>';
    }).join('');

    var hasMin = preset.min.some(function (o) { return o.value === prevMin; });
    var hasMax = preset.max.some(function (o) { return o.value === prevMax; });
    els.minBudget.value = hasMin ? prevMin : '';
    els.maxBudget.value = hasMax ? prevMax : '';
    state.minBudget = els.minBudget.value;
    state.maxBudget = els.maxBudget.value;
  }

  function updateSavedCounts() {
    var count = dataApi.getFavourites().length;
    if (els.navSavedCount) els.navSavedCount.textContent = String(count);
    if (els.pillSavedCount) els.pillSavedCount.textContent = String(count);
  }

  function syncQuickFilterPills() {
    var pills = document.querySelectorAll('[data-quick-filter]');
    pills.forEach(function (pill) {
      var val = pill.getAttribute('data-quick-filter');
      var active = false;
      if (state.savedOnly) {
        active = val === 'saved';
      } else {
        active = val === state.listingType;
      }
      pill.classList.toggle('is-active', active);
    });

    if (els.navSavedBtn) {
      els.navSavedBtn.classList.toggle('is-active', state.savedOnly);
      els.navSavedBtn.setAttribute('aria-pressed', state.savedOnly ? 'true' : 'false');
    }
  }

  function syncFormInputsFromState() {
    els.location.value = state.location;
    els.listingType.value = state.listingType;
    els.propertyType.value = state.propertyType;
    els.bedrooms.value = state.bedrooms;
    els.sortSelect.value = state.sort;
    syncQuickFilterPills();
  }

  function getFilteredAndSortedProperties() {
    var favs = dataApi.getFavourites();
    var query = state.location.trim().toLowerCase();
    var minB = state.minBudget !== '' ? Number(state.minBudget) : null;
    var maxB = state.maxBudget !== '' ? Number(state.maxBudget) : null;

    var filtered = dataApi.properties.filter(function (prop) {
      if (state.savedOnly && favs.indexOf(prop.id) === -1) return false;

      if (query) {
        var haystack = (prop.location + ' ' + prop.areaTag + ' ' + prop.title).toLowerCase();
        if (haystack.indexOf(query) === -1) return false;
      }

      if (state.listingType !== 'all' && prop.listingType !== state.listingType) {
        return false;
      }

      if (state.propertyType !== 'all' && prop.propertyType !== state.propertyType) {
        return false;
      }

      if (minB !== null && prop.price < minB) return false;
      if (maxB !== null && prop.price > maxB) return false;

      if (state.bedrooms !== 'all') {
        var reqBeds = Number(state.bedrooms);
        if (reqBeds === 0) {
          if (prop.bedrooms !== 0) return false;
        } else {
          if (prop.bedrooms < reqBeds) return false;
        }
      }

      return true;
    });

    filtered.sort(function (a, b) {
      if (state.sort === 'price-asc') return a.price - b.price;
      if (state.sort === 'price-desc') return b.price - a.price;
      return new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime();
    });

    return filtered;
  }

  function renderFeaturedProperties() {
    if (!els.featuredGrid) return;
    var featured = dataApi.properties.filter(function (p) { return p.featured; });
    els.featuredGrid.innerHTML = featured.map(function (p) {
      return dataApi.renderPropertyCard(p);
    }).join('');
  }

  function renderAllProperties() {
    if (!els.propertiesGrid) return;

    var matches = getFilteredAndSortedProperties();
    var total = matches.length;
    var visible = matches.slice(0, state.visibleCount);

    if (total === 0) {
      els.propertiesGrid.innerHTML = '';
      els.emptyState.hidden = false;
      els.loadMoreWrap.hidden = true;
      els.emptyStateMessage.textContent = state.savedOnly
        ? 'You have not saved any properties yet. Click the heart icon on any listing to bookmark it locally.'
        : 'No demonstration listings match your active search criteria. Try broadening your budget range or resetting all filters.';
    } else {
      els.emptyState.hidden = true;
      els.propertiesGrid.innerHTML = visible.map(function (p) {
        return dataApi.renderPropertyCard(p);
      }).join('');

      var remaining = total - visible.length;
      if (remaining > 0) {
        els.loadMoreWrap.hidden = false;
        els.loadMoreBtn.textContent = 'Load More Properties (' + remaining + ' more)';
        els.loadMoreMeta.textContent = 'Displaying ' + visible.length + ' of ' + total + ' matching properties';
      } else {
        els.loadMoreWrap.hidden = true;
      }
    }

    var summaryLabel = state.savedOnly ? 'saved' : 'matching';
    if (els.resultsCount) {
      els.resultsCount.innerHTML =
        'Showing <strong>' + visible.length + '</strong> of <strong>' + total + '</strong> ' + summaryLabel + ' ' + (total === 1 ? 'property' : 'properties');
    }
    if (els.searchSummary) {
      els.searchSummary.innerHTML =
        '<strong>' + total + '</strong> ' + summaryLabel + ' ' + (total === 1 ? 'property' : 'properties') + ' across Ahmedabad';
    }
  }

  function resetAllFilters() {
    state.location = '';
    state.listingType = 'all';
    state.propertyType = 'all';
    state.bedrooms = 'all';
    state.savedOnly = false;
    state.visibleCount = PAGE_SIZE;

    populateBudgetSelects('all', false);
    state.minBudget = '';
    state.maxBudget = '';
    syncFormInputsFromState();
    renderAllProperties();
  }

  function syncFavouriteButtonsAcrossPage(propertyId, isActive) {
    document.querySelectorAll('[data-fav-id="' + propertyId + '"]').forEach(function (btn) {
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function bindPropertyInteractions() {
    // Delegated favourite button handler across Featured and All Properties grids
    document.addEventListener('click', function (e) {
      var favBtn = e.target.closest('.fav-btn[data-fav-id]');
      if (!favBtn) return;

      var id = favBtn.getAttribute('data-fav-id');
      var result = dataApi.toggleFavourite(id);
      syncFavouriteButtonsAcrossPage(id, result.active);
      updateSavedCounts();

      if (state.savedOnly) {
        renderAllProperties();
      }
    });

    // Listing type dropdown dynamically adjusts budget presets
    els.listingType.addEventListener('change', function () {
      state.listingType = els.listingType.value;
      state.savedOnly = false;
      state.visibleCount = PAGE_SIZE;
      populateBudgetSelects(state.listingType, false);
      syncQuickFilterPills();
      renderAllProperties();
    });

    // Live filter updates on select changes
    [els.propertyType, els.bedrooms, els.minBudget, els.maxBudget].forEach(function (control) {
      control.addEventListener('change', function () {
        state.propertyType = els.propertyType.value;
        state.bedrooms = els.bedrooms.value;
        state.minBudget = els.minBudget.value;
        state.maxBudget = els.maxBudget.value;
        state.savedOnly = false;
        state.visibleCount = PAGE_SIZE;
        syncQuickFilterPills();
        renderAllProperties();
      });
    });

    // Search form submit updates location + scrolls smoothly to results
    els.searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      state.location = els.location.value;
      state.listingType = els.listingType.value;
      state.propertyType = els.propertyType.value;
      state.bedrooms = els.bedrooms.value;
      state.minBudget = els.minBudget.value;
      state.maxBudget = els.maxBudget.value;
      state.savedOnly = false;
      state.visibleCount = PAGE_SIZE;
      syncQuickFilterPills();
      renderAllProperties();

      var propSection = document.getElementById('properties');
      if (propSection) {
        propSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // Live location typing also filters seamlessly
    els.location.addEventListener('input', function () {
      state.location = els.location.value;
      state.visibleCount = PAGE_SIZE;
      renderAllProperties();
    });

    // Clear Filters buttons
    els.clearFiltersBtn.addEventListener('click', resetAllFilters);
    els.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Quick filter pills (All, Buy, Rent, Saved)
    document.querySelectorAll('[data-quick-filter]').forEach(function (pill) {
      pill.addEventListener('click', function () {
        var val = pill.getAttribute('data-quick-filter');
        state.visibleCount = PAGE_SIZE;
        if (val === 'saved') {
          state.savedOnly = !state.savedOnly;
        } else {
          state.savedOnly = false;
          state.listingType = val;
          els.listingType.value = val;
          populateBudgetSelects(val, false);
        }
        syncQuickFilterPills();
        renderAllProperties();
      });
    });

    // Header Saved button
    if (els.navSavedBtn) {
      els.navSavedBtn.addEventListener('click', function () {
        state.savedOnly = true;
        state.visibleCount = PAGE_SIZE;
        syncQuickFilterPills();
        renderAllProperties();
        var propSection = document.getElementById('properties');
        if (propSection) propSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Sort select
    els.sortSelect.addEventListener('change', function () {
      state.sort = els.sortSelect.value;
      state.visibleCount = PAGE_SIZE;
      renderAllProperties();
    });

    // Load More button
    els.loadMoreBtn.addEventListener('click', function () {
      state.visibleCount += PAGE_SIZE;
      renderAllProperties();
    });

    // Navbar / Services Buy & Rent shortcut links
    document.querySelectorAll('[data-listing-filter]').forEach(function (link) {
      link.addEventListener('click', function () {
        var val = link.getAttribute('data-listing-filter');
        state.savedOnly = false;
        state.listingType = val;
        state.visibleCount = PAGE_SIZE;
        els.listingType.value = val;
        populateBudgetSelects(val, false);
        syncQuickFilterPills();
        renderAllProperties();
      });
    });

    // Footer Property Category shortcut links
    document.querySelectorAll('[data-type-filter]').forEach(function (link) {
      link.addEventListener('click', function () {
        var val = link.getAttribute('data-type-filter');
        state.savedOnly = false;
        state.listingType = 'all';
        state.propertyType = val;
        state.visibleCount = PAGE_SIZE;
        populateBudgetSelects('all', false);
        syncFormInputsFromState();
        renderAllProperties();
      });
    });
  }

  function applyUrlParams() {
    var params = new URLSearchParams(window.location.search);
    var listing = params.get('listing');
    var propType = params.get('type');
    var saved = params.get('saved');

    if (listing === 'Buy' || listing === 'Rent') {
      state.listingType = listing;
      populateBudgetSelects(listing, false);
    } else {
      populateBudgetSelects('all', false);
    }

    if (propType) {
      state.propertyType = propType;
    }

    if (saved === '1') {
      state.savedOnly = true;
    }

    syncFormInputsFromState();
  }

  function initNavigationAndChrome() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    function handleScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (els.header) els.header.classList.toggle('is-scrolled', y > 24);
      if (els.backToTop) els.backToTop.classList.toggle('is-visible', y > 380);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (els.backToTop) {
      els.backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Mobile Hamburger Menu
    if (els.navToggle && els.navMenu) {
      function closeMobileMenu() {
        els.navToggle.setAttribute('aria-expanded', 'false');
        els.navMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      }

      els.navToggle.addEventListener('click', function () {
        var open = els.navToggle.getAttribute('aria-expanded') === 'true';
        els.navToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        els.navMenu.classList.toggle('is-open', !open);
        document.body.style.overflow = open ? '' : 'hidden';
      });

      els.navMenu.addEventListener('click', function (e) {
        if (e.target.closest('a') || e.target.closest('.saved-trigger')) {
          closeMobileMenu();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && els.navMenu.classList.contains('is-open')) {
          closeMobileMenu();
          els.navToggle.focus();
        }
      });
    }

    // Active Navigation Highlighting via Intersection Observer
    var navSectionLinks = document.querySelectorAll('[data-nav-section]');
    var sections = ['home', 'properties', 'about', 'contact']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      var navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeId = entry.target.id;
          navSectionLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-nav-section') === activeId);
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px' });

      sections.forEach(function (sec) { navObserver.observe(sec); });
    }
  }

  function initScrollReveals() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  function populateContactProperties() {
    if (!els.contactPropertySelect) return;
    var optionsHtml = dataApi.properties.map(function (p) {
      var label = p.title + ' — ' + p.areaTag + ' (' + p.listingType + ', ' + p.priceDisplay + ')';
      return '<option value="' + dataApi.escapeHtml(p.title) + '">' + dataApi.escapeHtml(label) + '</option>';
    }).join('');
    els.contactPropertySelect.insertAdjacentHTML('beforeend', optionsHtml);
  }

  function setFieldError(inputId, errorId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errorId);
    if (input) {
      input.classList.toggle('is-invalid', Boolean(msg));
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    if (err) err.textContent = msg || '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    var digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  function initForms() {
    // List Your Property Form
    var listForm = document.getElementById('list-property-form');
    var listSuccess = document.getElementById('list-property-success');
    var listSuccessText = document.getElementById('list-property-success-text');
    var listReset = document.getElementById('list-property-reset');

    if (listForm) {
      listForm.addEventListener('input', function (e) {
        if (e.target && e.target.id) setFieldError(e.target.id, 'error-' + e.target.id, '');
      });
      listForm.addEventListener('change', function (e) {
        if (e.target && e.target.id) setFieldError(e.target.id, 'error-' + e.target.id, '');
      });

      listForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var checks = [
          {
            id: 'owner-name',
            ok: document.getElementById('owner-name').value.trim().length >= 2,
            msg: 'Please enter the owner’s full name.'
          },
          {
            id: 'owner-email',
            ok: isValidEmail(document.getElementById('owner-email').value.trim()),
            msg: 'Please enter a valid email address.'
          },
          {
            id: 'owner-phone',
            ok: isValidPhone(document.getElementById('owner-phone').value.trim()),
            msg: 'Please enter a valid 10-digit phone number.'
          },
          {
            id: 'owner-location',
            ok: document.getElementById('owner-location').value.trim().length >= 3,
            msg: 'Please specify the property location in Ahmedabad.'
          },
          {
            id: 'owner-property-type',
            ok: document.getElementById('owner-property-type').value !== '',
            msg: 'Please select a property type.'
          },
          {
            id: 'owner-listing-type',
            ok: document.getElementById('owner-listing-type').value !== '',
            msg: 'Please choose Buy (Sale) or Rent (Lease).'
          },
          {
            id: 'owner-price',
            ok: document.getElementById('owner-price').value.trim().length >= 2 && /\d/.test(document.getElementById('owner-price').value),
            msg: 'Please enter an expected price in INR (e.g. ₹2.40 Cr).'
          },
          {
            id: 'owner-description',
            ok: document.getElementById('owner-description').value.trim().length >= 15,
            msg: 'Please provide a brief property description (at least 15 characters).'
          }
        ];

        var firstInvalid = null;
        checks.forEach(function (c) {
          setFieldError(c.id, 'error-' + c.id, c.ok ? '' : c.msg);
          if (!c.ok && !firstInvalid) firstInvalid = c.id;
        });

        if (firstInvalid) {
          document.getElementById(firstInvalid).focus();
          return;
        }

        var ownerName = document.getElementById('owner-name').value.trim();
        var propLoc = document.getElementById('owner-location').value.trim();
        var propType = document.getElementById('owner-property-type').value;

        listSuccessText.textContent =
          'Thank you, ' + ownerName + '. Your demonstration submission for a ' + propType + ' in ' + propLoc +
          ' passed validation. Note: This is a static frontend portfolio demonstration, so no listing has actually been submitted to an agency.';
        listForm.hidden = true;
        listSuccess.hidden = false;
      });

      if (listReset) {
        listReset.addEventListener('click', function () {
          listForm.reset();
          listSuccess.hidden = true;
          listForm.hidden = false;
        });
      }
    }

    // Contact & Enquiry Form
    var contactForm = document.getElementById('contact-enquiry-form');
    var contactSuccess = document.getElementById('contact-enquiry-success');
    var contactSuccessText = document.getElementById('contact-enquiry-success-text');
    var contactReset = document.getElementById('contact-enquiry-reset');

    if (contactForm) {
      contactForm.addEventListener('input', function (e) {
        if (e.target && e.target.id) setFieldError(e.target.id, 'error-' + e.target.id, '');
      });

      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var checks = [
          {
            id: 'contact-name',
            ok: document.getElementById('contact-name').value.trim().length >= 2,
            msg: 'Please enter your full name.'
          },
          {
            id: 'contact-email',
            ok: isValidEmail(document.getElementById('contact-email').value.trim()),
            msg: 'Please enter a valid email address.'
          },
          {
            id: 'contact-phone',
            ok: isValidPhone(document.getElementById('contact-phone').value.trim()),
            msg: 'Please enter a valid 10-digit phone number.'
          },
          {
            id: 'contact-message',
            ok: document.getElementById('contact-message').value.trim().length >= 10,
            msg: 'Please write a short message (at least 10 characters).'
          }
        ];

        var firstInvalid = null;
        checks.forEach(function (c) {
          setFieldError(c.id, 'error-' + c.id, c.ok ? '' : c.msg);
          if (!c.ok && !firstInvalid) firstInvalid = c.id;
        });

        if (firstInvalid) {
          document.getElementById(firstInvalid).focus();
          return;
        }

        var visitorName = document.getElementById('contact-name').value.trim();
        var selectedProp = document.getElementById('contact-property').value;
        contactSuccessText.textContent =
          'Thank you, ' + visitorName + '. Your demonstration enquiry regarding "' + selectedProp +
          '" has been validated locally. Because Haven Estates is a frontend demo website, no message was transmitted to a live real estate agent.';
        contactForm.hidden = true;
        contactSuccess.hidden = false;
      });

      if (contactReset) {
        contactReset.addEventListener('click', function () {
          contactForm.reset();
          contactSuccess.hidden = true;
          contactForm.hidden = false;
        });
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    cacheElements();
    initNavigationAndChrome();
    applyUrlParams();
    updateSavedCounts();
    renderFeaturedProperties();
    renderAllProperties();
    populateContactProperties();
    bindPropertyInteractions();
    initForms();
    initScrollReveals();
  });
})();
