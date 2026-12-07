/**
 * HAVEN ESTATES — Property Comparison Controller
 * Allows selecting up to 3 properties across index.html and property.html
 * and comparing key metrics side-by-side in an accessible modal dialog.
 */

(function () {
  'use strict';

  var dataApi = window.HavenData;
  if (!dataApi) return;

  var escapeHtml = dataApi.escapeHtml;
  var toastTimer = null;
  var lastFocusedBeforeModal = null;

  function showToast(message) {
    var toast = document.getElementById('ui-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
      setTimeout(function () {
        if (!toast.classList.contains('is-visible')) toast.hidden = true;
      }, 220);
    }, 3200);
  }

  function syncCompareButtons() {
    var list = dataApi.getCompareList();
    document.querySelectorAll('[data-compare-id]').forEach(function (btn) {
      var id = btn.getAttribute('data-compare-id');
      var active = list.indexOf(id) !== -1;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      var labelSpan = btn.querySelector('span');
      if (labelSpan) {
        if (btn.id === 'detail-compare-btn') {
          labelSpan.textContent = active ? 'Added to Compare' : 'Compare';
        } else {
          labelSpan.textContent = active ? 'Compared' : 'Compare';
        }
      }
      var prop = dataApi.getPropertyById(id);
      if (prop) {
        btn.setAttribute('aria-label', (active ? 'Remove ' : 'Add ') + prop.title + ' to comparison');
      }
    });
  }

  function renderCompareTray() {
    var tray = document.getElementById('compare-tray');
    var countEl = document.getElementById('compare-tray-count');
    var itemsEl = document.getElementById('compare-tray-items');
    var openBtn = document.getElementById('compare-open-btn');
    if (!tray || !countEl || !itemsEl) return;

    var ids = dataApi.getCompareList();
    countEl.textContent = String(ids.length);

    if (ids.length === 0) {
      tray.hidden = true;
      document.body.classList.remove('has-compare-tray');
      itemsEl.innerHTML = '';
      return;
    }

    tray.hidden = false;
    document.body.classList.add('has-compare-tray');

    itemsEl.innerHTML = ids.map(function (id) {
      var p = dataApi.getPropertyById(id);
      if (!p) return '';
      return (
        '<div class="compare-tray__chip">' +
          '<img src="' + escapeHtml(p.image) + '" alt="" width="36" height="24">' +
          '<span class="compare-tray__chip-name">' + escapeHtml(p.title) + '</span>' +
          '<button type="button" class="compare-tray__remove" data-compare-remove="' + escapeHtml(p.id) + '" aria-label="Remove ' + escapeHtml(p.title) + ' from comparison">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
          '</button>' +
        '</div>'
      );
    }).join('');

    if (openBtn) {
      openBtn.disabled = ids.length < 2;
      openBtn.textContent = ids.length < 2 ? 'Select 2+ to Compare' : 'Compare Now (' + ids.length + ')';
    }
  }

  function renderCompareModalBody() {
    var body = document.getElementById('compare-modal-body');
    if (!body) return;

    var props = dataApi.getCompareList().map(function (id) {
      return dataApi.getPropertyById(id);
    }).filter(Boolean);

    if (props.length === 0) {
      body.innerHTML =
        '<div class="empty-state">' +
          '<h3>No properties selected for comparison</h3>' +
          '<p>Click the Compare button on up to three property cards to evaluate them side by side.</p>' +
        '</div>';
      return;
    }

    var rows = [
      { label: 'Price', render: function (p) { return '<strong>' + escapeHtml(p.priceDisplay || dataApi.formatINR(p.price, p.listingType)) + '</strong>'; } },
      { label: 'Listing Type', render: function (p) { return escapeHtml(p.listingType); } },
      { label: 'Location', render: function (p) { return escapeHtml(p.location); } },
      { label: 'Property Type', render: function (p) { return escapeHtml(p.propertyType); } },
      { label: 'Bedrooms', render: function (p) { return escapeHtml(p.bedrooms > 0 ? p.bedrooms + ' Bedrooms' : (p.bedroomsLabel || 'Commercial')); } },
      { label: 'Bathrooms', render: function (p) { return escapeHtml(String(p.bathrooms) + ' Baths'); } },
      { label: 'Built-up Area', render: function (p) { return escapeHtml(p.areaSqFt.toLocaleString('en-IN') + ' sq ft'); } },
      { label: 'Furnishing', render: function (p) { return escapeHtml(p.furnishing || '—'); } },
      {
        label: 'Amenities',
        render: function (p) {
          return '<ul class="compare-amenities">' +
            (p.amenities || []).map(function (a) { return '<li>' + escapeHtml(a) + '</li>'; }).join('') +
          '</ul>';
        }
      }
    ];

    body.innerHTML =
      '<div class="compare-table-wrap">' +
        '<table class="compare-table">' +
          '<thead>' +
            '<tr>' +
              '<th scope="col" class="compare-table__attr">Specification</th>' +
              props.map(function (p) {
                var detailUrl = 'property.html?id=' + encodeURIComponent(p.id);
                return (
                  '<th scope="col" class="compare-table__prop">' +
                    '<div class="compare-prop-head">' +
                      '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.imageAlt) + '" width="280" height="186">' +
                      '<h3><a href="' + detailUrl + '">' + escapeHtml(p.title) + '</a></h3>' +
                      '<div class="compare-prop-head__actions">' +
                        '<a href="' + detailUrl + '" class="btn btn--outline btn--sm">View Details</a>' +
                        '<button type="button" class="btn btn--ghost btn--sm" data-compare-remove="' + escapeHtml(p.id) + '">Remove</button>' +
                      '</div>' +
                    '</div>' +
                  '</th>'
                );
              }).join('') +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            rows.map(function (row) {
              return (
                '<tr>' +
                  '<th scope="row" class="compare-table__attr">' + escapeHtml(row.label) + '</th>' +
                  props.map(function (p) {
                    return '<td>' + row.render(p) + '</td>';
                  }).join('') +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table>' +
      '</div>';
  }

  function getFocusableIn(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function openCompareModal() {
    var modal = document.getElementById('compare-modal');
    var closeBtn = document.getElementById('compare-modal-close');
    if (!modal) return;

    renderCompareModalBody();
    var toast = document.getElementById('ui-toast');
    if (toast) {
      toast.classList.remove('is-visible');
      toast.hidden = true;
    }
    lastFocusedBeforeModal = document.activeElement;
    modal.hidden = false;
    void modal.offsetWidth;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeCompareModal() {
    var modal = document.getElementById('compare-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    }, 200);
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  function refreshComparisonUI() {
    syncCompareButtons();
    renderCompareTray();
    var modal = document.getElementById('compare-modal');
    if (modal && modal.classList.contains('is-open')) {
      if (dataApi.getCompareList().length === 0) {
        closeCompareModal();
      } else {
        renderCompareModalBody();
      }
    }
  }

  function initCompare() {
    refreshComparisonUI();

    document.addEventListener('click', function (e) {
      var compareBtn = e.target.closest('[data-compare-id]');
      if (compareBtn) {
        var id = compareBtn.getAttribute('data-compare-id');
        var res = dataApi.toggleCompare(id);
        if (res.limitReached) {
          showToast('You can compare up to ' + dataApi.MAX_COMPARE + ' properties at a time. Remove one first.');
        } else {
          var prop = dataApi.getPropertyById(id);
          if (prop) {
            showToast(res.active ? '"' + prop.title + '" added to comparison (' + res.list.length + '/3).' : '"' + prop.title + '" removed from comparison.');
          }
        }
        refreshComparisonUI();
        return;
      }

      var removeBtn = e.target.closest('[data-compare-remove]');
      if (removeBtn) {
        var remId = removeBtn.getAttribute('data-compare-remove');
        dataApi.removeFromCompare(remId);
        refreshComparisonUI();
      }
    });

    var clearBtn = document.getElementById('compare-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        dataApi.clearCompare();
        refreshComparisonUI();
      });
    }

    var openBtn = document.getElementById('compare-open-btn');
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        if (dataApi.getCompareList().length < 2) {
          showToast('Select at least 2 properties to compare side by side.');
          return;
        }
        openCompareModal();
      });
    }

    var closeBtn = document.getElementById('compare-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeCompareModal);

    var modal = document.getElementById('compare-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeCompareModal();
      });

      modal.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeCompareModal();
          return;
        }
        if (e.key === 'Tab') {
          var focusables = getFocusableIn(modal);
          if (!focusables.length) return;
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initCompare);
  window.HavenCompare = {
    refresh: refreshComparisonUI,
    showToast: showToast
  };
})();
