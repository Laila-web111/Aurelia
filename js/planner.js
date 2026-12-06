/**
 * Aurelia - Travel Itinerary Planner
 */
document.addEventListener('DOMContentLoaded', () => {
  const tripForm = document.getElementById('trip-form');
  const tripSelect = document.getElementById('trip-select');
  const tripOverview = document.getElementById('trip-overview');
  const activityForm = document.getElementById('activity-form');
  const deleteTripBtn = document.getElementById('delete-trip-btn');
  const tripMessage = document.getElementById('trip-form-message');
  const destinationSelect = document.getElementById('trip-destination');

  let activeTripId = null;

  function showMessage(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.className = `planner-message ${type}`;
    el.hidden = false;
    setTimeout(() => { el.hidden = true; }, 3500);
  }

  function populateDestinationSelect() {
    if (!destinationSelect) return;
    const destinations = getAllDestinations().slice().sort((a,b) => a.name.localeCompare(b.name));
    const current = destinationSelect.value;
    destinationSelect.innerHTML = '<option value="">Select a destination</option>' +
      destinations.map(d => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)}, ${escapeHtml(d.country)}</option>`).join('');
    // Preselect from query param
    const pre = getQueryParam('destination');
    if (pre && destinations.some(d => d.id === pre)) {
      destinationSelect.value = pre;
    } else if (current) {
      destinationSelect.value = current;
    }
  }

  function loadTrips() { return getTrips(); }
  function persistTrips(trips) { saveTrips(trips); }

  function getActiveTrip() {
    return loadTrips().find(t => t.id === activeTripId) || null;
  }

  function refreshTripSelect() {
    const trips = loadTrips();
    if (!tripSelect) return;
    tripSelect.innerHTML = '<option value="">Select a trip</option>' +
      trips.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`).join('');
    if (activeTripId && trips.some(t => t.id === activeTripId)) {
      tripSelect.value = activeTripId;
    } else if (trips.length > 0) {
      activeTripId = trips[trips.length - 1].id;
      tripSelect.value = activeTripId;
    } else {
      activeTripId = null;
    }
  }

  function dayDiff(start, end) {
    const s = new Date(start + 'T00:00:00');
    const e = new Date(end + 'T00:00:00');
    const diff = Math.round((e - s) / (1000 * 60 * 60 * 24));
    return diff;
  }

  function getTripDays(trip) {
    const days = [];
    if (!trip.startDate || !trip.endDate) return days;
    const start = new Date(trip.startDate + 'T00:00:00');
    const end = new Date(trip.endDate + 'T00:00:00');
    if (isNaN(start) || isNaN(end) || end < start) return days;
    const total = dayDiff(trip.startDate, trip.endDate);
    for (let i = 0; i <= total; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      days.push({ index: i + 1, date: `${yyyy}-${mm}-${dd}` });
    }
    return days;
  }

  function renderTrip() {
    if (!tripOverview) return;
    const trip = getActiveTrip();
    if (!trip) {
      tripOverview.innerHTML = `
        <div class="trip-overview-empty">
          <p>No trip selected yet. Create a new trip to begin planning your itinerary.</p>
        </div>`;
      if (activityForm) activityForm.style.display = 'none';
      if (deleteTripBtn) deleteTripBtn.style.display = 'none';
      return;
    }

    if (deleteTripBtn) deleteTripBtn.style.display = 'inline-flex';
    if (activityForm) activityForm.style.display = 'block';

    const dest = getDestinationById(trip.destinationId);
    const destLabel = dest ? `${dest.name}, ${dest.country}` : (trip.destinationName || 'Custom destination');
    const days = getTripDays(trip);

    // Build activities by day
    const activitiesByDay = {};
    (trip.activities || []).forEach(a => {
      if (!activitiesByDay[a.date]) activitiesByDay[a.date] = [];
      activitiesByDay[a.date].push(a);
    });
    Object.keys(activitiesByDay).forEach(k => {
      activitiesByDay[k].sort((a,b) => (a.time || '').localeCompare(b.time || ''));
    });

    const daysHtml = days.map(day => {
      const items = activitiesByDay[day.date] || [];
      const itemsHtml = items.length ? items.map(a => `
        <li class="activity-item">
          <div class="activity-item-left">
            <span class="activity-time">${a.time ? escapeHtml(a.time) : '—'}</span>
            <div>
              <span class="activity-name">${escapeHtml(a.name)}</span>
              ${a.note ? `<span class="activity-note">${escapeHtml(a.note)}</span>` : ''}
            </div>
          </div>
          <button class="btn-icon-remove" data-action="remove-activity" data-trip="${escapeHtml(trip.id)}" data-activity="${escapeHtml(a.id)}" aria-label="Remove activity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </li>`).join('') : '<li class="day-empty">No activities planned for this day yet.</li>';

      return `
        <div class="itinerary-day">
          <div class="day-header">
            <h4>Day ${day.index}</h4>
            <span class="day-date">${formatDate(day.date)}</span>
          </div>
          <ul class="activity-list">${itemsHtml}</ul>
        </div>`;
    }).join('');

    tripOverview.innerHTML = `
      <div class="trip-title-row">
        <div>
          <h3>${escapeHtml(trip.name)}</h3>
          <p class="trip-destination-label">${escapeHtml(destLabel)}</p>
        </div>
      </div>
      <div class="trip-meta">
        <span class="trip-meta-item"><strong>Dates:</strong> ${formatDate(trip.startDate)} – ${formatDate(trip.endDate)}</span>
        <span class="trip-meta-item"><strong>Duration:</strong> ${days.length} day${days.length === 1 ? '' : 's'}</span>
        <span class="trip-meta-item"><strong>Activities:</strong> ${(trip.activities || []).length}</span>
      </div>
      <div class="itinerary-days">
        ${daysHtml || '<p class="day-empty">Set valid trip dates to see your day-by-day itinerary.</p>'}
      </div>
    `;

    // Populate day select in activity form
    const daySelect = document.getElementById('activity-day');
    if (daySelect) {
      daySelect.innerHTML = '<option value="">Select a day</option>' +
        days.map(d => `<option value="${d.date}">Day ${d.index} — ${formatDate(d.date)}</option>`).join('');
    }
  }

  // Create trip
  if (tripForm) {
    tripForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('trip-name').value.trim();
      const destinationId = document.getElementById('trip-destination').value;
      const startDate = document.getElementById('trip-start').value;
      const endDate = document.getElementById('trip-end').value;

      if (!name) { showMessage(tripMessage, 'Please enter a trip name.', 'error'); return; }
      if (!destinationId) { showMessage(tripMessage, 'Please select a destination.', 'error'); return; }
      if (!startDate || !endDate) { showMessage(tripMessage, 'Please select both start and end dates.', 'error'); return; }
      if (new Date(endDate) < new Date(startDate)) { showMessage(tripMessage, 'End date must be on or after the start date.', 'error'); return; }

      const dest = getDestinationById(destinationId);
      const trips = loadTrips();
      const newTrip = {
        id: generateId('trip'),
        name,
        destinationId,
        destinationName: dest ? `${dest.name}, ${dest.country}` : '',
        startDate,
        endDate,
        activities: [],
        createdAt: new Date().toISOString()
      };
      trips.push(newTrip);
      persistTrips(trips);
      activeTripId = newTrip.id;
      refreshTripSelect();
      renderTrip();
      tripForm.reset();
      // keep destination preselect cleared
      showMessage(tripMessage, 'Trip created successfully. Start adding activities below.', 'success');
      showToast('Trip created!', 'success');
    });
  }

  // Switch trip
  if (tripSelect) {
    tripSelect.addEventListener('change', () => {
      activeTripId = tripSelect.value || null;
      renderTrip();
    });
  }

  // Delete trip
  if (deleteTripBtn) {
    deleteTripBtn.addEventListener('click', () => {
      const trip = getActiveTrip();
      if (!trip) return;
      if (!window.confirm(`Delete "${trip.name}"? This cannot be undone.`)) return;
      const trips = loadTrips().filter(t => t.id !== trip.id);
      persistTrips(trips);
      activeTripId = trips.length ? trips[trips.length - 1].id : null;
      refreshTripSelect();
      renderTrip();
      showToast('Trip deleted.', 'info');
    });
  }

  // Add activity
  if (activityForm) {
    activityForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const trip = getActiveTrip();
      if (!trip) { showToast('Create or select a trip first.', 'error'); return; }
      const date = document.getElementById('activity-day').value;
      const time = document.getElementById('activity-time').value;
      const name = document.getElementById('activity-name').value.trim();
      const note = document.getElementById('activity-note').value.trim();

      if (!date) { showToast('Please select a day.', 'error'); return; }
      if (!name) { showToast('Please enter an activity name.', 'error'); return; }

      const trips = loadTrips();
      const t = trips.find(x => x.id === trip.id);
      if (!t) return;
      t.activities = t.activities || [];
      t.activities.push({ id: generateId('act'), date, time, name, note });
      persistTrips(trips);
      renderTrip();
      activityForm.reset();
      // preserve day selection convenience? no, reset is fine
      // restore the day select options after reset
      const daySelect = document.getElementById('activity-day');
      if (daySelect) {
        const days = getTripDays(t);
        daySelect.innerHTML = '<option value="">Select a day</option>' +
          days.map(d => `<option value="${d.date}">Day ${d.index} — ${formatDate(d.date)}</option>`).join('');
        daySelect.value = date; // keep same day selected for quick adds
      }
      showToast('Activity added to your itinerary.', 'success');
    });
  }

  // Remove activity (delegation)
  if (tripOverview) {
    tripOverview.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="remove-activity"]');
      if (!btn) return;
      const tripId = btn.getAttribute('data-trip');
      const actId = btn.getAttribute('data-activity');
      const trips = loadTrips();
      const t = trips.find(x => x.id === tripId);
      if (!t) return;
      t.activities = (t.activities || []).filter(a => a.id !== actId);
      persistTrips(trips);
      renderTrip();
      showToast('Activity removed.', 'info');
    });
  }

  // Init
  populateDestinationSelect();
  refreshTripSelect();
  renderTrip();
});
