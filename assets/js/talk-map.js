(() => {
  const container = document.getElementById('talk-map');
  const talks = [...document.getElementById('talk-data').content.children];
  if (!talks.length || !window.L || !L.markerClusterGroup) return;

  container.hidden = false;
  document.querySelector('.talk-toolbar').hidden = false;
  const map = L.map(container, {scrollWheelZoom: false, zoomSnap: 0.25});
  const french = document.documentElement.lang === 'fr';
  if (french) {
    map.zoomControl.remove();
    L.control.zoom({zoomInTitle: 'Zoom avant', zoomOutTitle: 'Zoom arrière'}).addTo(map);
  }
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).addTo(map);

  function icon(count) {
    return L.divIcon({
      className: 'talk-pin',
      html: count > 1 ? String(count) : '',
      iconSize: count > 1 ? [36, 36] : [20, 20]
    });
  }

  const markers = L.markerClusterGroup({
    maxClusterRadius: 42,
    zoomToBoundsOnClick: false,
    spiderfyOnMaxZoom: false,
    showCoverageOnHover: false,
    iconCreateFunction: cluster => icon(cluster.getChildCount())
  });
  talks.forEach((talk, index) => {
    markers.addLayer(L.marker(talk.dataset.coords.split(',').map(Number), {
      icon: icon(1), title: talk.dataset.place, talkIndex: index
    }));
  });
  map.addLayer(markers);

  markers.on('click clusterclick', event => {
    const point = event.layer;
    const items = point.getAllChildMarkers ? point.getAllChildMarkers() : [point];
    const content = document.createElement('div');
    content.className = 'talk-details';
    items.sort((a, b) => a.options.talkIndex - b.options.talkIndex);
    items.forEach(item => content.append(talks[item.options.talkIndex].cloneNode(true)));
    if (new Set(items.map(item => item.options.title)).size > 1) {
      const zoom = document.createElement('button');
      zoom.textContent = french ? 'Zoomer sur ces lieux' : 'Zoom to these locations';
      zoom.onclick = () => {
        map.closePopup();
        map.fitBounds(point.getBounds(), {padding: [40, 40], maxZoom: 12});
      };
      content.prepend(zoom);
    }
    L.popup({
      maxWidth: Math.min(350, container.clientWidth - 68),
      maxHeight: Math.min(310, container.clientHeight - 100),
      autoPanPadding: [12, 12]
    }).setLatLng(point.getLatLng()).setContent(content).openOn(map);
  });

  function reset() {
    map.closePopup();
    map.fitBounds(markers.getBounds(), {padding: [32, 32], maxZoom: 10});
  }
  document.getElementById('reset-map').onclick = reset;
  reset();
})();
