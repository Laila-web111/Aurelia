/**
 * Aurelia - Map integration (Leaflet + OpenStreetMap)
 */
function initDestinationMap(destination) {
  const mapEl = document.getElementById('destination-map');
  if (!mapEl || !destination || typeof L === 'undefined') return;

  const map = L.map(mapEl, { scrollWheelZoom: false }).setView([destination.lat, destination.lng], 7);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const marker = L.marker([destination.lat, destination.lng]).addTo(map);
  marker.bindPopup(`
    <div style="font-family:'DM Sans',sans-serif; padding:4px 2px;">
      <strong style="font-size:14px; color:#183D35;">${escapeHtml(destination.name)}</strong><br>
      <span style="font-size:12px; color:#666;">${escapeHtml(destination.country)}</span>
    </div>
  `).openPopup();

  // Add a few nearby/related destination markers for context
  const others = getAllDestinations().filter(d => d.id !== destination.id);
  others.forEach(d => {
    const m = L.marker([d.lat, d.lng]).addTo(map);
    m.bindPopup(`
      <div style="font-family:'DM Sans',sans-serif; padding:4px 2px;">
        <strong style="font-size:14px; color:#183D35;">${escapeHtml(d.name)}</strong><br>
        <span style="font-size:12px; color:#666;">${escapeHtml(d.country)}</span><br>
        <a href="destination.html?id=${encodeURIComponent(d.id)}" style="font-size:12px; color:#C5A46D; text-decoration:none;">View destination &rarr;</a>
      </div>
    `);
  });

  // Ensure map renders correctly after layout
  setTimeout(() => map.invalidateSize(), 100);
}
