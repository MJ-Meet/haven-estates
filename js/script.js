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
        { value: '', label: 'Select Buy or Rent first' }
      ],
      max: [
        { value: '', label: 'Select Buy or Rent first' }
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
    els.budgetModeHint = document.getElementById('budget-mode-hint');
    els.clearFiltersBtn = document.getElementById('clear-filters-btn');
    els.searchSummary = document.getElementById('search-summary');

    els.featuredGrid = document.getElementById('featured-grid');
    els.propertiesGrid = document.getElementById('properties-grid');
    els.resultsCount = document.getElementById('results-count');
    els.sortSelect = document.getElementById('sort-select');
    els.activeFiltersBar = document.getElementById('active-filters-bar');
    els.activeFiltersChips = document.getElementById('active-filters-chips');
    els.toolbarResetBtn = document.getElementById('toolbar-reset-btn');
    els.emptyState = document.getElementById('empty-state');
    els.emptyStateMessage = document.getElementById('empty-state-message');
    els.emptyActiveSummary = document.getElementById('empty-active-summary');
    els.emptyResetBtn = document.getElementById('empty-reset-btn');
    els.emptyShowBuyBtn = document.getElementById('empty-show-buy-btn');
    els.emptyShowRentBtn = document.getElementById('empty-show-rent-btn');
    els.loadMoreWrap = document.getElementById('load-more-wrap');
    els.loadMoreBtn = document.getElementById('load-more-btn');
    els.loadMoreMeta = document.getElementById('load-more-meta');
    els.explorerSplit = document.getElementById('explorer-split');
    els.mapPinsLayer = document.getElementById('map-pins-layer');
    els.mapPreviewCard = document.getElementById('map-preview-card');
    els.neighbourhoodsGrid = document.getElementById('neighbourhoods-grid');
    els.journalGrid = document.getElementById('journal-grid');
    els.backToTop = document.getElementById('back-to-top');
    els.contactPropertySelect = document.getElementById('contact-property');
  }

  function populateBudgetSelects(listingMode, preserveSelection) {
    var mode = BUDGET_PRESETS[listingMode] ? listingMode : 'all';
    var preset = BUDGET_PRESETS[mode];
    var isAllMode = mode === 'all';
    var prevMin = preserveSelection ? els.minBudget.value : '';
    var prevMax = preserveSelection ? els.maxBudget.value : '';

    els.minBudget.innerHTML = preset.min.map(function (opt) {
      return '<option value="' + opt.value + '">' + opt.label + '</option>';
    }).join('');
    els.maxBudget.innerHTML = preset.max.map(function (opt) {
      return '<option value="' + opt.value + '">' + opt.label + '</option>';
    }).join('');

    els.minBudget.disabled = isAllMode;
    els.maxBudget.disabled = isAllMode;

    if (els.budgetModeHint) {
      els.budgetModeHint.hidden = !isAllMode;
    }

    if (isAllMode) {
      els.minBudget.value = '';
      els.maxBudget.value = '';
      state.minBudget = '';
      state.maxBudget = '';
      return;
    }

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

    document.querySelectorAll('[data-mode-tab]').forEach(function (tab) {
      var modeVal = tab.getAttribute('data-mode-tab');
      var active = !state.savedOnly && modeVal === state.listingType;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (els.navSavedBtn) {
      els.navSavedBtn.classList.toggle('is-active', state.savedOnly);
      els.navSavedBtn.setAttribute('aria-pressed', state.savedOnly ? 'true' : 'false');
    }
  }

  function getActiveFilterItems() {
    var items = [];
    if (state.savedOnly) {
      items.push({ key: 'savedOnly', label: 'Saved Favourites' });
    }
    if (state.location.trim()) {
      items.push({ key: 'location', label: 'Location: ' + state.location.trim() });
    }
    if (state.listingType !== 'all') {
      items.push({ key: 'listingType', label: 'Listing: ' + state.listingType });
    }
    if (state.propertyType !== 'all') {
      items.push({ key: 'propertyType', label: 'Type: ' + state.propertyType });
    }
    if (state.bedrooms !== 'all') {
      var bedLabel = state.bedrooms === '0' ? 'Commercial / Studio' : state.bedrooms + '+ Beds';
      items.push({ key: 'bedrooms', label: bedLabel });
    }
    if (state.minBudget !== '') {
      items.push({
        key: 'minBudget',
        label: 'Min: ' + dataApi.formatINR(Number(state.minBudget), state.listingType)
      });
    }
    if (state.maxBudget !== '') {
      items.push({
        key: 'maxBudget',
        label: 'Max: ' + dataApi.formatINR(Number(state.maxBudget), state.listingType)
      });
    }
    return items;
  }

  function renderActiveFiltersBar() {
    if (!els.activeFiltersBar || !els.activeFiltersChips) return;
    var items = getActiveFilterItems();

    if (items.length === 0) {
      els.activeFiltersBar.hidden = true;
      els.activeFiltersChips.innerHTML = '';
      return items;
    }

    els.activeFiltersBar.hidden = false;
    els.activeFiltersChips.innerHTML = items.map(function (item) {
      return (
        '<button type="button" class="active-chip" data-clear-filter="' + dataApi.escapeHtml(item.key) + '" aria-label="Remove filter ' + dataApi.escapeHtml(item.label) + '">' +
          '<span>' + dataApi.escapeHtml(item.label) + '</span>' +
          '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
        '</button>'
      );
    }).join('');
    return items;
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
    var activeItems = renderActiveFiltersBar() || [];

    if (total === 0) {
      els.propertiesGrid.innerHTML = '';
      els.emptyState.hidden = false;
      els.loadMoreWrap.hidden = true;
      els.emptyStateMessage.textContent = state.savedOnly
        ? 'You have not saved any properties yet. Click the heart icon on any listing to bookmark it locally.'
        : 'No demonstration listings match your active search criteria. Try removing a filter or switching transaction mode.';
      if (els.emptyActiveSummary) {
        els.emptyActiveSummary.textContent = activeItems.length
          ? 'Active criteria: ' + activeItems.map(function (i) { return i.label; }).join(' · ')
          : '';
      }
    } else {
      els.emptyState.hidden = true;
      els.propertiesGrid.innerHTML = visible.map(function (p, idx) {
        return dataApi.renderPropertyCard(p, { index: idx });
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
    if (window.HavenCompare && typeof window.HavenCompare.refresh === 'function') {
      window.HavenCompare.refresh();
    }
    if (typeof dataApi.bindImageFallbacks === 'function') {
      dataApi.bindImageFallbacks(els.allGrid);
    }
    updateMapState(matches);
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

    // Segmented Buy / Rent mode tabs inside search panel
    document.querySelectorAll('[data-mode-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var val = tab.getAttribute('data-mode-tab');
        state.listingType = val;
        state.savedOnly = false;
        state.visibleCount = PAGE_SIZE;
        els.listingType.value = val;
        populateBudgetSelects(val, false);
        syncQuickFilterPills();
        renderAllProperties();
      });
    });

    // Live filter updates on select changes (with min/max budget consistency guard)
    [els.propertyType, els.bedrooms, els.minBudget, els.maxBudget].forEach(function (control) {
      control.addEventListener('change', function () {
        state.propertyType = els.propertyType.value;
        state.bedrooms = els.bedrooms.value;
        state.minBudget = els.minBudget.value;
        state.maxBudget = els.maxBudget.value;

        if (state.minBudget && state.maxBudget && Number(state.minBudget) > Number(state.maxBudget)) {
          if (control === els.minBudget) {
            state.maxBudget = '';
            els.maxBudget.value = '';
          } else {
            state.minBudget = '';
            els.minBudget.value = '';
          }
        }

        state.savedOnly = false;
        state.visibleCount = PAGE_SIZE;
        syncQuickFilterPills();
        renderAllProperties();
      });
    });

    // Active filter chip removal
    if (els.activeFiltersChips) {
      els.activeFiltersChips.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-clear-filter]');
        if (!chip) return;
        var key = chip.getAttribute('data-clear-filter');
        state.visibleCount = PAGE_SIZE;
        if (key === 'savedOnly') state.savedOnly = false;
        if (key === 'location') state.location = '';
        if (key === 'propertyType') state.propertyType = 'all';
        if (key === 'bedrooms') state.bedrooms = 'all';
        if (key === 'minBudget') {
          state.minBudget = '';
          els.minBudget.value = '';
        }
        if (key === 'maxBudget') {
          state.maxBudget = '';
          els.maxBudget.value = '';
        }
        if (key === 'listingType') {
          state.listingType = 'all';
          populateBudgetSelects('all', false);
        }
        syncFormInputsFromState();
        renderAllProperties();
      });
    }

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

      var propSection = document.getElementById('discover');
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
    if (els.toolbarResetBtn) els.toolbarResetBtn.addEventListener('click', resetAllFilters);

    if (els.emptyShowBuyBtn) {
      els.emptyShowBuyBtn.addEventListener('click', function () {
        resetAllFilters();
        state.listingType = 'Buy';
        els.listingType.value = 'Buy';
        populateBudgetSelects('Buy', false);
        syncQuickFilterPills();
        renderAllProperties();
      });
    }
    if (els.emptyShowRentBtn) {
      els.emptyShowRentBtn.addEventListener('click', function () {
        resetAllFilters();
        state.listingType = 'Rent';
        els.listingType.value = 'Rent';
        populateBudgetSelects('Rent', false);
        syncQuickFilterPills();
        renderAllProperties();
      });
    }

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
        var propSection = document.getElementById('discover');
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

    // Footer Property Category & Neighbourhood shortcut links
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

    document.querySelectorAll('[data-footer-area]').forEach(function (link) {
      link.addEventListener('click', function () {
        var area = link.getAttribute('data-footer-area');
        resetAllFilters();
        state.location = area;
        syncFormInputsFromState();
        renderAllProperties();
      });
    });
  }

  function applyUrlParams() {
    var params = new URLSearchParams(window.location.search);
    var listing = params.get('listing');
    var propType = params.get('type');
    var area = params.get('area');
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

    if (area) {
      state.location = area;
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
      if (els.header) els.header.classList.toggle('is-scrolled', y > 40);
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
        if (e.target.closest('a') || e.target.closest('.nav-saved-btn')) {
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
    var sections = ['discover', 'neighbourhoods', 'journal', 'services']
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
    if (window.HavenCompare && typeof window.HavenCompare.refresh === 'function') {
      window.HavenCompare.refresh();
    }
  }

  function renderNeighbourhoods() {
    if (!els.neighbourhoodsGrid || !dataApi.neighbourhoods) return;

    els.neighbourhoodsGrid.innerHTML = dataApi.neighbourhoods.map(function (area, idx) {
      var matchingCount = dataApi.properties.filter(function (p) {
        return (p.location + ' ' + p.areaTag).toLowerCase().indexOf(area.name.toLowerCase()) !== -1;
      }).length;
      var num = String(idx + 1).padStart(2, '0');

      return (
        '<article class="neighbourhood-card">' +
          '<div class="neighbourhood-card__media">' +
            '<img src="' + dataApi.escapeHtml(area.image) + '" alt="Illustrative architecture in ' + dataApi.escapeHtml(area.name) + ', Ahmedabad" loading="lazy" decoding="async" width="600" height="400">' +
            '<span class="neighbourhood-card__num">' + num + '</span>' +
            '<span class="neighbourhood-card__count">' + matchingCount + ' Demo ' + (matchingCount === 1 ? 'Listing' : 'Listings') + '</span>' +
          '</div>' +
          '<div class="neighbourhood-card__body">' +
            '<span class="neighbourhood-card__tagline">' + dataApi.escapeHtml(area.tagline) + '</span>' +
            '<h3>' + dataApi.escapeHtml(area.name) + '</h3>' +
            '<p>' + dataApi.escapeHtml(area.description) + '</p>' +
            '<ul class="neighbourhood-card__tags">' +
              area.highlights.map(function (tag) {
                return '<li>' + dataApi.escapeHtml(tag) + '</li>';
              }).join('') +
            '</ul>' +
            '<button type="button" class="btn btn--outline-dark btn--sm btn--full" data-area-explore="' + dataApi.escapeHtml(area.name) + '">' +
              '<span>Explore ' + dataApi.escapeHtml(area.name) + '</span>' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    els.neighbourhoodsGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-area-explore]');
      if (!btn) return;
      var areaName = btn.getAttribute('data-area-explore');
      resetAllFilters();
      state.location = areaName;
      syncFormInputsFromState();
      renderAllProperties();
      var propSection = document.getElementById('discover');
      if (propSection) propSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function updateMapState(currentMatches) {
    if (!els.mapPinsLayer || !dataApi.mapNodes) return;
    var activeLoc = state.location.trim().toLowerCase();

    els.mapPinsLayer.innerHTML = dataApi.mapNodes.map(function (node) {
      var count = currentMatches.filter(function (p) {
        return (p.location + ' ' + p.areaTag).toLowerCase().indexOf(node.query.toLowerCase()) !== -1;
      }).length;
      var isActive = activeLoc && (
        activeLoc === node.query.toLowerCase() ||
        activeLoc === node.label.toLowerCase() ||
        node.query.toLowerCase().indexOf(activeLoc) !== -1
      );
      return (
        '<button type="button" class="map-pin' + (isActive ? ' is-active' : '') + (count === 0 ? ' is-empty' : '') + '" ' +
          'style="left:' + node.x + '%;top:' + node.y + '%;" ' +
          'data-map-area="' + dataApi.escapeHtml(node.query) + '" ' +
          'aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
          '<span>' + dataApi.escapeHtml(node.label) + '</span>' +
          '<span class="map-pin__count">' + count + '</span>' +
        '</button>'
      );
    }).join('');

    if (els.mapPreviewCard) {
      var previewProp = currentMatches[0] || null;
      if (!previewProp) {
        els.mapPreviewCard.innerHTML =
          '<p class="map-preview-card__empty">No demo listings match the active filters. Reset filters or choose another neighbourhood pin.</p>';
      } else {
        var detailUrl = 'property.html?id=' + encodeURIComponent(previewProp.id);
        els.mapPreviewCard.innerHTML =
          '<div class="map-preview-item">' +
            '<img src="' + dataApi.escapeHtml(previewProp.image) + '" alt="' + dataApi.escapeHtml(previewProp.imageAlt) + '" width="78" height="60">' +
            '<div>' +
              '<div class="map-preview-item__kicker">' + (activeLoc ? 'Selected Node Preview' : 'Top Match Preview') + ' · ' + dataApi.escapeHtml(previewProp.listingType) + '</div>' +
              '<div class="map-preview-item__title">' + dataApi.escapeHtml(previewProp.title) + '</div>' +
              '<div class="map-preview-item__meta">' + dataApi.escapeHtml(previewProp.areaTag) + ' · ' + dataApi.escapeHtml(previewProp.priceDisplay) + '</div>' +
              '<a href="' + detailUrl + '" class="map-preview-item__link">Open Dossier →</a>' +
            '</div>' +
          '</div>';
      }
    }
  }

  function initSchematicMap() {
    if (els.mapPinsLayer) {
      els.mapPinsLayer.addEventListener('click', function (e) {
        var pin = e.target.closest('[data-map-area]');
        if (!pin) return;
        var area = pin.getAttribute('data-map-area');
        state.visibleCount = PAGE_SIZE;
        state.savedOnly = false;
        if (state.location.trim().toLowerCase() === area.toLowerCase()) {
          state.location = '';
        } else {
          state.location = area;
        }
        syncFormInputsFromState();
        renderAllProperties();
      });
    }

    document.querySelectorAll('[data-explorer-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.getAttribute('data-explorer-view');
        var isMap = view === 'map';
        if (els.explorerSplit) {
          els.explorerSplit.classList.toggle('is-map-view', isMap);
        }
        document.querySelectorAll('[data-explorer-view]').forEach(function (other) {
          var active = other.getAttribute('data-explorer-view') === view;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });
  }

  function initJournal() {
    if (!els.journalGrid || !dataApi.journalStories) return;

    els.journalGrid.innerHTML = dataApi.journalStories.map(function (story, idx) {
      var isLead = idx === 0;
      return (
        '<article class="journal-card' + (isLead ? ' journal-card--lead' : '') + '">' +
          '<div class="journal-card__media">' +
            '<img src="' + dataApi.escapeHtml(story.image) + '" alt="' + dataApi.escapeHtml(story.imageAlt) + '" loading="lazy" decoding="async" width="800" height="500">' +
          '</div>' +
          '<div class="journal-card__body">' +
            '<div class="journal-card__meta">' +
              '<span>' + dataApi.escapeHtml(story.category) + '</span>' +
              '<span class="journal-card__index">' + dataApi.escapeHtml(story.index) + '</span>' +
            '</div>' +
            '<div>' +
              '<h3>' + dataApi.escapeHtml(story.title) + '</h3>' +
              '<p style="margin-top:0.65rem;">' + dataApi.escapeHtml(story.excerpt) + '</p>' +
            '</div>' +
            '<button type="button" class="journal-link" data-journal-id="' + dataApi.escapeHtml(story.id) + '">' +
              '<span>Read Essay</span>' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var modal = document.getElementById('journal-modal');
    var modalTitle = document.getElementById('journal-modal-title');
    var modalKicker = document.getElementById('journal-modal-kicker');
    var modalImg = document.getElementById('journal-modal-img');
    var modalBody = document.getElementById('journal-modal-body');
    var modalClose = document.getElementById('journal-modal-close');
    var lastJournalTrigger = null;

    if (!modal) return;

    function openStory(storyId, trigger) {
      var story = dataApi.journalStories.find(function (s) { return s.id === storyId; });
      if (!story) return;
      lastJournalTrigger = trigger || document.activeElement;
      modalKicker.textContent = story.category + ' · ' + story.readTime;
      modalTitle.textContent = story.title;
      modalImg.src = story.image;
      modalImg.alt = story.imageAlt;
      modalBody.innerHTML = story.paragraphs.map(function (p) {
        return '<p>' + dataApi.escapeHtml(p) + '</p>';
      }).join('');

      modal.hidden = false;
      void modal.offsetWidth;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      modalClose.focus();
    }

    function closeStory() {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(function () {
        if (!modal.classList.contains('is-open')) modal.hidden = true;
      }, 200);
      if (lastJournalTrigger && typeof lastJournalTrigger.focus === 'function') {
        lastJournalTrigger.focus();
      }
    }

    els.journalGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-journal-id]');
      if (!btn) return;
      openStory(btn.getAttribute('data-journal-id'), btn);
    });

    modalClose.addEventListener('click', closeStory);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeStory();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        e.preventDefault();
        closeStory();
      }
    });
  }

  function initMortgageCalculator() {
    var presetSelect = document.getElementById('calc-property-preset');
    var priceInput = document.getElementById('calc-price');
    var priceRange = document.getElementById('calc-price-range');
    var priceFormatted = document.getElementById('calc-price-formatted');
    var downAmtInput = document.getElementById('calc-down-amount');
    var downPctInput = document.getElementById('calc-down-percent');
    var downRange = document.getElementById('calc-down-range');
    var downFormatted = document.getElementById('calc-down-formatted');
    var rateInput = document.getElementById('calc-rate');
    var rateRange = document.getElementById('calc-rate-range');
    var yearsInput = document.getElementById('calc-years');
    var yearsRange = document.getElementById('calc-years-range');

    var emiOut = document.getElementById('calc-emi');
    var emiSub = document.getElementById('calc-emi-sub');
    var loanOut = document.getElementById('calc-loan-amount');
    var interestOut = document.getElementById('calc-total-interest');
    var repaymentOut = document.getElementById('calc-total-repayment');
    var barPrincipal = document.getElementById('calc-bar-principal');
    var barInterest = document.getElementById('calc-bar-interest');
    var pctPrincipal = document.getElementById('calc-pct-principal');
    var pctInterest = document.getElementById('calc-pct-interest');

    if (!priceInput || !emiOut) return;

    if (presetSelect) {
      var buyProps = dataApi.properties.filter(function (p) { return p.listingType === 'Buy'; });
      presetSelect.insertAdjacentHTML('beforeend', buyProps.map(function (p) {
        return '<option value="' + p.price + '">' + dataApi.escapeHtml(p.title + ' — ' + p.priceDisplay) + '</option>';
      }).join(''));
    }

    function clamp(num, min, max) {
      if (!Number.isFinite(num)) return min;
      return Math.min(Math.max(num, min), max);
    }

    function calculateAndRender() {
      var price = clamp(parseFloat(priceInput.value), 500000, 500000000);
      var downAmt = clamp(parseFloat(downAmtInput.value), 0, price);
      var rate = clamp(parseFloat(rateInput.value), 1, 25);
      var years = clamp(parseFloat(yearsInput.value), 1, 35);

      var loanAmount = Math.max(0, price - downAmt);
      var months = Math.round(years * 12);
      var monthlyRate = rate / 12 / 100;

      var emi = 0;
      if (loanAmount > 0 && months > 0) {
        if (monthlyRate === 0) {
          emi = loanAmount / months;
        } else {
          var factor = Math.pow(1 + monthlyRate, months);
          emi = (loanAmount * monthlyRate * factor) / (factor - 1);
        }
      }

      var totalRepayment = emi * months;
      var totalInterest = Math.max(0, totalRepayment - loanAmount);
      var downPct = price > 0 ? Math.round((downAmt / price) * 100) : 0;

      if (priceFormatted) priceFormatted.textContent = dataApi.formatINR(price, 'Buy');
      if (downFormatted) downFormatted.textContent = downPct + '% (' + dataApi.formatINR(downAmt, 'Buy') + ')';

      emiOut.textContent = dataApi.formatExactINR(emi);
      if (emiSub) {
        emiSub.textContent = 'Based on ' + rate.toFixed(2) + '% p.a. over ' + years + ' years (' + months + ' monthly instalments)';
      }
      if (loanOut) loanOut.textContent = dataApi.formatExactINR(loanAmount);
      if (interestOut) interestOut.textContent = dataApi.formatExactINR(totalInterest);
      if (repaymentOut) repaymentOut.textContent = dataApi.formatExactINR(totalRepayment);

      var principalShare = totalRepayment > 0 ? Math.round((loanAmount / totalRepayment) * 100) : 100;
      var interestShare = Math.max(0, 100 - principalShare);
      if (barPrincipal) barPrincipal.style.width = principalShare + '%';
      if (barInterest) barInterest.style.width = interestShare + '%';
      if (pctPrincipal) pctPrincipal.textContent = principalShare + '%';
      if (pctInterest) pctInterest.textContent = interestShare + '%';
    }

    function syncDownFromPercent(pct) {
      var price = clamp(parseFloat(priceInput.value), 500000, 500000000);
      var cleanPct = clamp(pct, 0, 90);
      downPctInput.value = String(cleanPct);
      if (downRange) downRange.value = String(clamp(cleanPct, 10, 80));
      downAmtInput.value = String(Math.round((price * cleanPct) / 100));
      calculateAndRender();
    }

    function syncPrice(newPrice) {
      var cleanPrice = clamp(newPrice, 500000, 500000000);
      priceInput.value = String(cleanPrice);
      if (priceRange) priceRange.value = String(clamp(cleanPrice, 5000000, 120000000));
      var pct = clamp(parseFloat(downPctInput.value) || 20, 0, 90);
      downAmtInput.value = String(Math.round((cleanPrice * pct) / 100));
      calculateAndRender();
    }

    if (presetSelect) {
      presetSelect.addEventListener('change', function () {
        if (!presetSelect.value) return;
        syncPrice(Number(presetSelect.value));
      });
    }

    priceInput.addEventListener('input', function () {
      if (presetSelect) presetSelect.value = '';
      syncPrice(parseFloat(priceInput.value) || 500000);
    });
    if (priceRange) {
      priceRange.addEventListener('input', function () {
        if (presetSelect) presetSelect.value = '';
        syncPrice(parseFloat(priceRange.value));
      });
    }

    downAmtInput.addEventListener('input', function () {
      var price = clamp(parseFloat(priceInput.value), 500000, 500000000);
      var amt = clamp(parseFloat(downAmtInput.value) || 0, 0, price);
      var pct = Math.round((amt / price) * 100);
      downPctInput.value = String(pct);
      if (downRange) downRange.value = String(clamp(pct, 10, 80));
      calculateAndRender();
    });

    downPctInput.addEventListener('input', function () {
      syncDownFromPercent(parseFloat(downPctInput.value) || 0);
    });
    if (downRange) {
      downRange.addEventListener('input', function () {
        syncDownFromPercent(parseFloat(downRange.value));
      });
    }

    rateInput.addEventListener('input', function () {
      var r = clamp(parseFloat(rateInput.value) || 1, 1, 25);
      if (rateRange) rateRange.value = String(clamp(r, 6, 15));
      calculateAndRender();
    });
    if (rateRange) {
      rateRange.addEventListener('input', function () {
        rateInput.value = rateRange.value;
        calculateAndRender();
      });
    }

    yearsInput.addEventListener('input', function () {
      var y = clamp(parseFloat(yearsInput.value) || 1, 1, 35);
      if (yearsRange) yearsRange.value = String(clamp(y, 5, 30));
      calculateAndRender();
    });
    if (yearsRange) {
      yearsRange.addEventListener('input', function () {
        yearsInput.value = yearsRange.value;
        calculateAndRender();
      });
    }

    var params = new URLSearchParams(window.location.search);
    var calcPriceParam = params.get('calcPrice');
    if (calcPriceParam && Number(calcPriceParam) >= 500000) {
      var targetPrice = Number(calcPriceParam);
      if (presetSelect) {
        var hasPreset = Array.prototype.some.call(presetSelect.options, function (o) {
          return Number(o.value) === targetPrice;
        });
        if (hasPreset) presetSelect.value = String(targetPrice);
      }
      syncPrice(targetPrice);
    } else {
      calculateAndRender();
    }
  }

  function renderFeaturedShowcase() {
    var container = document.getElementById('featured-showcase');
    if (!container) return;

    var featured = dataApi.properties.filter(function (p) { return p.featured; });
    if (featured.length < 3) featured = dataApi.properties.slice(0, 3);
    var lead = featured[0];
    var supporting = featured.slice(1, 3);
    if (!lead) return;

    var leadFav = dataApi.isFavourite(lead.id);
    var leadHref = 'property.html?id=' + encodeURIComponent(lead.id);

    var supportingHtml = supporting.map(function (item) {
      var itemFav = dataApi.isFavourite(item.id);
      var itemHref = 'property.html?id=' + encodeURIComponent(item.id);
      var specsText = (item.bedrooms > 0 ? item.bedrooms + ' BHK · ' : '') + item.areaSqFt.toLocaleString('en-IN') + ' sq ft';
      return (
        '<article class="featured-showcase__item">' +
          '<a href="' + itemHref + '" class="featured-showcase__thumb" aria-label="View details for ' + dataApi.escapeHtml(item.title) + '">' +
            '<img src="' + dataApi.escapeHtml(item.image) + '" alt="' + dataApi.escapeHtml(item.imageAlt) + '" loading="lazy" decoding="async">' +
          '</a>' +
          '<div class="featured-showcase__item-body">' +
            '<div class="featured-showcase__meta">' +
              '<span>' + dataApi.escapeHtml(item.areaTag) + '</span>' +
              '<span>' + dataApi.escapeHtml(item.listingType) + '</span>' +
            '</div>' +
            '<h3 class="featured-showcase__item-title"><a href="' + itemHref + '">' + dataApi.escapeHtml(item.title) + '</a></h3>' +
            '<div class="featured-showcase__price">' + dataApi.escapeHtml(item.priceDisplay) + '</div>' +
            '<div style="font-size:0.84rem;color:var(--color-muted-dark);">' + dataApi.escapeHtml(specsText) + '</div>' +
            '<div class="featured-showcase__actions">' +
              '<a href="' + itemHref + '" class="btn btn--outline-dark btn--sm">View Details</a>' +
              '<button type="button" class="fav-btn' + (itemFav ? ' is-active' : '') + '" data-fav-id="' + dataApi.escapeHtml(item.id) + '" aria-pressed="' + (itemFav ? 'true' : 'false') + '" aria-label="Save ' + dataApi.escapeHtml(item.title) + ' to favourites">' +
                '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6.716-4.35-9.193-8.19C.987 9.99 2.094 6.2 5.44 5.21c2.09-.62 4.356.16 5.718 1.84.316.39.566.79.842 1.15.276-.36.526-.76.842-1.15 1.362-1.68 3.628-2.46 5.718-1.84 3.346.99 4.453 4.78 2.633 7.6C18.716 16.65 12 21 12 21z"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var leadSpecs = (lead.bedrooms > 0 ? lead.bedrooms + ' Bedrooms · ' : '') + lead.bathrooms + ' Baths · ' + lead.areaSqFt.toLocaleString('en-IN') + ' sq ft';

    container.innerHTML =
      '<article class="featured-showcase__lead">' +
        '<a href="' + leadHref + '" class="featured-showcase__media" aria-label="View details for ' + dataApi.escapeHtml(lead.title) + '">' +
          '<img src="' + dataApi.escapeHtml(lead.image) + '" alt="' + dataApi.escapeHtml(lead.imageAlt) + '" loading="lazy" decoding="async">' +
          '<span class="featured-showcase__badge">Lead Residence · ' + dataApi.escapeHtml(lead.listingType) + '</span>' +
        '</a>' +
        '<div class="featured-showcase__body">' +
          '<div class="featured-showcase__meta">' +
            '<span>' + dataApi.escapeHtml(lead.location) + '</span>' +
            '<span>' + dataApi.escapeHtml(leadSpecs) + '</span>' +
          '</div>' +
          '<h3 class="featured-showcase__title"><a href="' + leadHref + '">' + dataApi.escapeHtml(lead.title) + '</a></h3>' +
          '<div class="featured-showcase__price">' + dataApi.escapeHtml(lead.priceDisplay) + '</div>' +
          '<p class="featured-showcase__desc">' + dataApi.escapeHtml(lead.summary) + '</p>' +
          '<div class="featured-showcase__actions">' +
            '<a href="' + leadHref + '" class="btn btn--copper btn--sm">View Property Dossier</a>' +
            '<button type="button" class="fav-btn' + (leadFav ? ' is-active' : '') + '" data-fav-id="' + dataApi.escapeHtml(lead.id) + '" aria-pressed="' + (leadFav ? 'true' : 'false') + '" aria-label="Save ' + dataApi.escapeHtml(lead.title) + ' to favourites">' +
              '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6.716-4.35-9.193-8.19C.987 9.99 2.094 6.2 5.44 5.21c2.09-.62 4.356.16 5.718 1.84.316.39.566.79.842 1.15.276-.36.526-.76.842-1.15 1.362-1.68 3.628-2.46 5.718-1.84 3.346.99 4.453 4.78 2.633 7.6C18.716 16.65 12 21 12 21z"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>' +
      '<div class="featured-showcase__stack">' + supportingHtml + '</div>';
  }

  function renderTestimonials() {
    var grid = document.getElementById('testimonials-grid');
    if (!grid || !Array.isArray(dataApi.testimonials)) return;

    grid.innerHTML = dataApi.testimonials.map(function (t) {
      return (
        '<article class="testimonial-card reveal">' +
          '<span class="testimonial-card__badge">' + dataApi.escapeHtml(t.label) + '</span>' +
          '<p class="testimonial-card__quote">&ldquo;' + dataApi.escapeHtml(t.quote) + '&rdquo;</p>' +
          '<div class="testimonial-card__author">' +
            '<span class="testimonial-card__name">' + dataApi.escapeHtml(t.name) + '</span>' +
            '<span class="testimonial-card__context">' + dataApi.escapeHtml(t.context) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function initNewsletterForm() {
    var form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = document.getElementById('newsletter-email');
      var emailVal = emailInput ? emailInput.value.trim() : '';

      if (!emailVal || !isValidEmail(emailVal)) {
        setFieldError('newsletter-email', 'error-newsletter-email', 'Please enter a valid email address.');
        if (emailInput) emailInput.focus();
        return;
      }

      setFieldError('newsletter-email', 'error-newsletter-email', '');
      var successBox = document.getElementById('newsletter-success');
      var successText = document.getElementById('newsletter-success-text');
      if (successText) {
        successText.textContent = 'Demo briefing preview recorded for ' + emailVal + ' (frontend only; no email is sent).';
      }
      if (successBox) successBox.hidden = false;
      form.reset();
    });
  }

  function initHeroParallax() {
    var heroImg = document.querySelector('.hero-editorial__right img');
    if (!heroImg) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || window.pageYOffset || 0;
        var offset = Math.min(28, Math.max(0, y * 0.06));
        heroImg.style.setProperty('--hero-parallax', offset.toFixed(1) + 'px');
        ticking = false;
      });
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    cacheElements();
    initNavigationAndChrome();
    applyUrlParams();
    updateSavedCounts();
    initSchematicMap();
    renderFeaturedShowcase();
    renderAllProperties();
    renderNeighbourhoods();
    initJournal();
    renderTestimonials();
    initMortgageCalculator();
    populateContactProperties();
    bindPropertyInteractions();
    initForms();
    initNewsletterForm();
    initHeroParallax();
    initScrollReveals();
    if (typeof dataApi.bindImageFallbacks === 'function') {
      dataApi.bindImageFallbacks(document);
    }
  });
})();
