/* Interactive office directory with geographic map pins. */
(function () {
  'use strict';
  var D = window.ADCA;
  if (!D) return;

  function init() {
    var mapCanvas = document.getElementById('camp-map-view');
    var mapFallback = document.getElementById('camp-map-fallback');
    var list = document.getElementById('camp-office-list');
    var detail = document.getElementById('camp-office-detail');
    var search = document.getElementById('camp-office-search');
    var count = document.getElementById('camp-office-count');
    if (!mapCanvas || !list || !detail || !search) return;

    /* City-center coordinates, using the listed branch cities. */
    var cityCoordinates = {
      'Surat':     { lat: 21.1959, lon: 72.8302, state: 'Gujarat', kind: 'Head Office' },
      'Delhi':     { lat: 28.65195, lon: 77.23149, state: 'Delhi', kind: 'Branch Office' },
      'Mumbai':    { lat: 19.07283, lon: 72.88261, state: 'Maharashtra', kind: 'Branch Office' },
      'Ahmedabad': { lat: 23.02579, lon: 72.58727, state: 'Gujarat', kind: 'Branch Office' },
      'Jaipur':    { lat: 26.91962, lon: 75.78781, state: 'Rajasthan', kind: 'Branch Office' },
      'Hyderabad': { lat: 17.38405, lon: 78.45636, state: 'Telangana', kind: 'Branch Office' },
      'Vapi':      { lat: 20.36381, lon: 72.92290, state: 'Gujarat', kind: 'Branch Office' },
      'Chennai':   { lat: 13.08784, lon: 80.27847, state: 'Tamil Nadu', kind: 'Branch Office' },
      'Kolkata':   { lat: 22.56263, lon: 88.36304, state: 'West Bengal', kind: 'Branch Office' }
    };
    var offices = [{
      city: 'Surat',
      address: D.firm.address,
      phone: D.firm.phone,
      phoneHref: D.firm.phoneHref,
      kind: cityCoordinates.Surat.kind,
      state: cityCoordinates.Surat.state,
      lat: cityCoordinates.Surat.lat,
      lon: cityCoordinates.Surat.lon
    }].concat(D.branches.map(function (branch) {
      var location = cityCoordinates[branch.city] || {};
      return {
        city: branch.city,
        address: branch.addr,
        phone: branch.phone || D.firm.phone,
        phoneHref: branch.phone ? 'tel:' + branch.phone.replace(/[^0-9+]/g, '') : D.firm.phoneHref,
        kind: location.kind || 'Branch Office',
        state: location.state || '',
        lat: location.lat,
        lon: location.lon
      };
    }));
    var activeCity = 'Surat';
    var map = null;
    var markers = {};

    function escapeHtml(value) {
      return String(value || '').replace(/[&<>"]/g, function (char) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char];
      });
    }
    function mapHref(office) {
      return 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(office.address + ', ' + office.city);
    }
    function markerHtml(office, index) {
      var number = String(index + 1).padStart(2, '0');
      var label = escapeHtml(office.city + ' \u00b7 ' + office.state);
      var aria = 'View ' + escapeHtml(office.city) + ', ' + escapeHtml(office.state) +
        (office.kind === 'Head Office' ? ' head office' : ' branch office');
      /* A short stagger so the pins arrive one after another. */
      var delay = Math.min(index * 70, 700);
      return '<button class="camp-office-pin' + (office.city === activeCity ? ' is-active' : '') +
        '" type="button" data-city="' + escapeHtml(office.city) + '" aria-label="' + aria +
        '" aria-pressed="' + (office.city === activeCity) + '" title="' + label +
        '" data-label="' + label + '" style="animation-delay:' + delay + 'ms">' +
        '<span>' + number + '</span></button>';
    }
    /* Where the map opens: the whole country in view, Kashmir to Kanyakumari. */
    var INDIA = {
      centre: [23.2, 80.0],
      zoom: 3.9
    };

    function initMap() {
      /* The library is checked by the watcher that calls this, not here: the
         old guard tested for Leaflet's window.L, which no longer exists, so
         it showed the "map could not load" notice every time. */
      if (mapFallback) mapFallback.hidden = true;
      /* Mappls (MapmyIndia), not OpenStreetMap. OSM draws Jammu & Kashmir
       * along the Line of Control, which leaves Pakistan-occupied Kashmir and
       * Aksai Chin outside India - a depiction an Indian firm may not publish.
       * Mappls is an Indian provider and renders the official boundary, with
       * J&K and Ladakh whole, as a matter of course rather than as a setting.
       *
       * The key is public by design: it travels in the page to every visitor,
       * and what protects it is the domain whitelist in the Mappls console,
       * not secrecy. */
      /* The SDK takes the id of the container, not the element. */
      map = new mappls.Map(mapCanvas.id, {
        center: INDIA.centre,
        zoom: INDIA.zoom,
        minZoom: 3.4,
        maxZoom: 16,
        zoomControl: true,
        location: false,
        fullscreenControl: false,
        scrollWheel: false
      });
      offices.forEach(function (office, index) {
        var marker = new mappls.Marker({
          map: map,
          position: { lat: office.lat, lng: office.lon },
          html: markerHtml(office, index),
          popupHtml: null
        });
        if (marker.addListener) {
          marker.addListener('click', function () { showOffice(office.city, true); });
        }
        markers[office.city] = marker;
      });
      /* The pins carry their own markup, so a click anywhere on one reaches
       * the document even where the SDK does not forward it. */
      mapCanvas.addEventListener('click', function (event) {
        var pin = event.target.closest && event.target.closest('.camp-office-pin');
        if (pin) showOffice(pin.getAttribute('data-city'), true);
      });
    }
    function renderMarkers(matched) {
      /* The pin markup is ours, so its state is set on the element rather
       * than by asking the map to redraw a marker. */
      offices.forEach(function (office) {
        var pin = mapCanvas.querySelector('.camp-office-pin[data-city="' +
          office.city.replace(/"/g, '') + '"]');
        if (!pin) return;
        var on = office.city === activeCity;
        pin.classList.toggle('is-active', on);
        pin.setAttribute('aria-pressed', String(on));
        var shown = !matched || matched.indexOf(office) !== -1;
        pin.parentNode.style.display = shown ? '' : 'none';
      });
    }
    function renderList(query) {
      var q = query.trim().toLowerCase();
      var matched = offices.filter(function (office) {
        return (office.city + ' ' + office.state + ' ' + office.kind).toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = matched.length ? matched.map(function (office) {
        var index = offices.indexOf(office);
        return '<button class="camp-office-option' + (office.city === activeCity ? ' is-active' : '') +
          '" type="button" data-city="' + escapeHtml(office.city) + '" aria-pressed="' +
          (office.city === activeCity) + '">' +
          '<span class="camp-office-option__number">' + String(index + 1).padStart(2, '0') + '</span>' +
          '<span class="camp-office-option__text"><strong>' + escapeHtml(office.city) +
          '</strong><small>' + escapeHtml(office.kind) + ' · ' + escapeHtml(office.state) +
          '</small></span><span class="camp-office-option__arrow" aria-hidden="true">↗</span></button>';
      }).join('') : '<p class="camp-office-empty">No office matches that search. Try another city.</p>';
      if (count) count.textContent = matched.length + (matched.length === 1 ? ' office' : ' offices');
      renderMarkers(matched);
    }
    function showOffice(city, focusMap) {
      var office = offices.filter(function (item) { return item.city === city; })[0];
      if (!office) return;
      activeCity = office.city;
      detail.innerHTML = '<span class="camp-office-detail__tag">' + escapeHtml(office.kind) +
        ' · AGARWAL &amp; DHANDHANIA</span><h3>' + escapeHtml(office.city) +
        ' <span>· ' + escapeHtml(office.state) + '</span>' +
        '</h3><div class="camp-office-detail__actions"><a href="' + escapeHtml(office.phoneHref) +
        '">Call ' + escapeHtml(office.city === 'Surat' || office.phone !== D.firm.phone ? office.phone : 'Surat office') +
        '</a><a href="' + mapHref(office) + '" target="_blank" rel="noopener noreferrer">Directions ↗</a></div>';
      renderList(search.value);
      if (map && focusMap) {
        map.setView([office.lat, office.lon], 8);
      }
    }

    list.addEventListener('click', function (event) {
      var button = event.target.closest('.camp-office-option');
      if (button) showOffice(button.getAttribute('data-city'), true);
    });
    search.addEventListener('input', function () { renderList(search.value); });
    /* The SDK arrives on its own schedule. Its documented callback never
     * fires - its bootstrap throws before reaching it - and mappls.Map is
     * still undefined at window load, so neither hook is dependable. Watch
     * for the constructor instead and build the map the moment it exists. */
    (function waitForSdk(tries) {
      if (window.mappls && window.mappls.Map) { initMap(); return; }
      if (tries > 100) {                       /* ~15s, then say so plainly */
        if (mapFallback) {
          mapFallback.hidden = false;
          mapFallback.innerHTML = 'The map could not load right now. ' +
            '<a href="https://www.google.com/maps/search/?api=1&query=India">Open in Google Maps \u2197</a>';
        }
        return;
      }
      window.setTimeout(function () { waitForSdk(tries + 1); }, 150);
    }(0));
    renderList('');
    showOffice(activeCity, false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
