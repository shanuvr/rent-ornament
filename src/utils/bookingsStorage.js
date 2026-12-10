export const BOOKINGS_STORAGE_KEY = 'rentora_bookings';
export const BOOKINGS_INIT_KEY = 'rentora_bookings_initialized';
export const BOOKINGS_UPDATED_EVENT = 'rentora_bookings_updated';

const hasLegacyToolItems = (list) =>
  Array.isArray(list) &&
  list.some((b) =>
    b.items?.some(
      (item) =>
        String(item.id).startsWith('tool-') ||
        String(item.image).includes('/images/tools/')
    )
  );

export const getBookings = () => {
  try {
    const stored = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveBookings = (bookings) => {
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    localStorage.setItem(BOOKINGS_INIT_KEY, '1');
    window.dispatchEvent(new Event(BOOKINGS_UPDATED_EVENT));
  } catch {
    // ignore storage errors
  }
};

export const initBookingsIfNeeded = (createSeedData) => {
  try {
    const isInitialized = localStorage.getItem(BOOKINGS_INIT_KEY) === '1';
    const storedRaw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    const parsed = storedRaw ? JSON.parse(storedRaw) : null;

    if (hasLegacyToolItems(parsed)) {
      const seedData = createSeedData();
      saveBookings(seedData);
      return seedData;
    }

    if (isInitialized || Array.isArray(parsed)) {
      if (!isInitialized) {
        localStorage.setItem(BOOKINGS_INIT_KEY, '1');
      }
      return Array.isArray(parsed) ? parsed : [];
    }

    const seedData = createSeedData();
    saveBookings(seedData);
    return seedData;
  } catch {
    return [];
  }
};

export const deleteBookingById = (bookingId) => {
  const current = getBookings();
  const updated = current.filter((b) => b.bookingId !== bookingId);
  saveBookings(updated);
  return updated;
};

export const clearAllBookings = () => {
  saveBookings([]);
  return [];
};

