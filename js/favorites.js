/**
 * Aurelia - Favorites Page
 */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('favorites-grid');
  const emptyState = document.getElementById('favorites-empty');
  const countEl = document.getElementById('favorites-count');
  const clearBtn = document.getElementById('clear-favorites-btn');

  function renderFavorites() {
    if (!grid) return;
    const favIds = getFavorites();
    const destinations = getDestinationsByIds(favIds);
    grid.innerHTML = '';

    if (countEl) {
      countEl.textContent = destinations.length === 0
        ? 'No saved destinations yet.'
        : `${destinations.length} saved destination${destinations.length === 1 ? '' : 's'}`;
    }

    if (destinations.length === 0) {
      grid.hidden = true;
      if (emptyState) emptyState.hidden = false;
      if (clearBtn) clearBtn.style.display = 'none';
      return;
    }

    grid.hidden = false;
    if (emptyState) emptyState.hidden = true;
    if (clearBtn) clearBtn.style.display = 'inline-flex';

    destinations.forEach(dest => {
      const card = createDestinationCard(dest, {
        showRemove: true,
        onRemove: () => renderFavorites()
      });
      grid.appendChild(card);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const favs = getFavorites();
      if (!favs.length) return;
      const confirmed = window.confirm('Remove all saved destinations from your favorites?');
      if (!confirmed) return;
      saveToStorage(STORAGE_KEYS.favorites, []);
      renderFavorites();
      showToast('All favorites cleared.', 'info');
    });
  }

  renderFavorites();
});
