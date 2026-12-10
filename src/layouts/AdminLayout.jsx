import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import AdminSidebar from '../components/admin/AdminSidebar';
import {
  getBookings,
  initBookingsIfNeeded,
  saveBookings,
  BOOKINGS_UPDATED_EVENT,
} from '../utils/bookingsStorage';

const createSeedBookings = () => {
    const today = new Date();
    const formatSeedDate = (d) =>
      d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    const toISO = (d) => d.toISOString().split('T')[0];

    const daysAgo = (n) => {
      const d = new Date(today);
      d.setDate(today.getDate() - n);
      return d;
    };
    const daysAhead = (n) => {
      const d = new Date(today);
      d.setDate(today.getDate() + n);
      return d;
    };

    const yesterday = daysAgo(1);
    const twoDaysAgo = daysAgo(2);
    const threeDaysAgo = daysAgo(3);
    const fourDaysAgo = daysAgo(4);
    const fiveDaysAgo = daysAgo(5);
    const sixDaysAgo = daysAgo(6);
    const eightDaysAgo = daysAgo(8);
    const tenDaysAgo = daysAgo(10);
    const twelveDaysAgo = daysAgo(12);

    const tomorrow = daysAhead(1);
    const dayAfter = daysAhead(2);

    const seedData = [
      // 1. Ananya Menon (Kochi) - Just now, Today (Confirmed / Uncollected)
      {
        bookingId: 'BK-130951',
        txnId: 'TXN-849102',
        bookingTime: 'Just now',
        createdAt: today.toISOString(),
        status: 'Confirmed',
        pickupStatus: 'uncollected',
        customer: {
          name: 'Ananya Menon',
          phone: '+91 98471 20491',
          location: 'Kadavanthra, Kochi',
        },
        items: [
          {
            id: 'orn-001',
            name: 'Royal Kundan & Pearl Bridal Necklace Set',
            category: 'bridal',
            categoryName: 'Bridal Sets',
            image: '/images/ornaments/bridal_kundan_set.jpg',
            rentalPrice: 2800,
            priceUnit: 'day',
            stock: 3,
            quantity: 1,
            fromDate: toISO(today),
            toDate: toISO(tomorrow),
            formattedFrom: formatSeedDate(today),
            formattedTo: formatSeedDate(tomorrow),
            rentalDays: 1,
            subtotal: 2800,
            totalAmount: 2800,
          },
        ],
        subtotal: 2800,
        depositAmount: 0,
        totalAmount: 2800,
      },

      // 2. Fathima Shaji (Kozhikode) - Just now, Today (Confirmed / Uncollected)
      {
        bookingId: 'BK-148203',
        txnId: 'TXN-619284',
        bookingTime: 'Just now',
        createdAt: today.toISOString(),
        status: 'Confirmed',
        pickupStatus: 'uncollected',
        customer: {
          name: 'Fathima Shaji',
          phone: '+91 97450 88210',
          location: 'Mavoor Road, Kozhikode',
        },
        items: [
          {
            id: 'orn-007',
            name: 'Bridal Kundan Passa & Maang Tikka Set',
            category: 'headpieces',
            categoryName: 'Maang Tikka & Hair',
            image: '/images/ornaments/maang_tikka.jpg',
            rentalPrice: 800,
            priceUnit: 'day',
            stock: 5,
            quantity: 1,
            fromDate: toISO(today),
            toDate: toISO(dayAfter),
            formattedFrom: formatSeedDate(today),
            formattedTo: formatSeedDate(dayAfter),
            rentalDays: 2,
            subtotal: 1600,
            totalAmount: 1600,
          },
        ],
        subtotal: 1600,
        depositAmount: 0,
        totalAmount: 1600,
      },

      // 3. Meera Nair (Thrissur) - Just now, Today (Confirmed / Uncollected, 2 items)
      {
        bookingId: 'BK-159482',
        txnId: 'TXN-304918',
        bookingTime: 'Just now',
        createdAt: today.toISOString(),
        status: 'Confirmed',
        pickupStatus: 'uncollected',
        customer: {
          name: 'Meera Nair',
          phone: '+91 94471 55390',
          location: 'Swaraj Round, Thrissur',
        },
        items: [
          {
            id: 'orn-002',
            name: 'Antique Temple Lakshmi Long Haram',
            category: 'necklaces',
            categoryName: 'Necklaces & Chokers',
            image: '/images/ornaments/temple_haram.jpg',
            rentalPrice: 1650,
            priceUnit: 'day',
            stock: 5,
            quantity: 1,
            fromDate: toISO(today),
            toDate: toISO(dayAfter),
            formattedFrom: formatSeedDate(today),
            formattedTo: formatSeedDate(dayAfter),
            rentalDays: 2,
            subtotal: 3300,
            totalAmount: 3300,
          },
          {
            id: 'orn-005',
            name: 'Traditional Kemp & Pearl Kada Bangles (Pair)',
            category: 'bangles',
            categoryName: 'Bangles & Kadas',
            image: '/images/ornaments/kemp_bangles.jpg',
            rentalPrice: 550,
            priceUnit: 'day',
            stock: 6,
            quantity: 1,
            fromDate: toISO(today),
            toDate: toISO(dayAfter),
            formattedFrom: formatSeedDate(today),
            formattedTo: formatSeedDate(dayAfter),
            rentalDays: 2,
            subtotal: 1100,
            totalAmount: 1100,
          },
        ],
        subtotal: 4400,
        depositAmount: 0,
        totalAmount: 4400,
      },

      // 4. Sneha Varghese (Ernakulam) - Handed Over, Due Today (ETR Due Today)
      {
        bookingId: 'BK-201948',
        txnId: 'TXN-519204',
        bookingTime: '10:45 AM',
        createdAt: twoDaysAgo.toISOString(),
        status: 'Handed Over',
        pickupStatus: 'collected',
        customer: {
          name: 'Sneha Varghese',
          phone: '+91 99951 74102',
          location: 'Edappally, Ernakulam',
        },
        items: [
          {
            id: 'orn-008',
            name: 'Antique Temple Waistband (Vaddanam)',
            category: 'waistbands',
            categoryName: 'Waistbands & Anklets',
            image: '/images/ornaments/vaddanam.jpg',
            rentalPrice: 1200,
            priceUnit: 'day',
            stock: 3,
            quantity: 1,
            fromDate: toISO(twoDaysAgo),
            toDate: toISO(today),
            formattedFrom: formatSeedDate(twoDaysAgo),
            formattedTo: formatSeedDate(today),
            rentalDays: 2,
            subtotal: 2400,
            totalAmount: 2400,
          },
        ],
        subtotal: 2400,
        depositAmount: 0,
        totalAmount: 2400,
      },

      // 5. Divya Krishnan (Thiruvananthapuram) - Handed Over, Overdue ETR
      {
        bookingId: 'BK-218493',
        txnId: 'TXN-729401',
        bookingTime: '9:15 AM',
        createdAt: threeDaysAgo.toISOString(),
        status: 'Handed Over',
        pickupStatus: 'collected',
        customer: {
          name: 'Divya Krishnan',
          phone: '+91 98462 39014',
          location: 'Kowdiar, Trivandrum',
        },
        items: [
          {
            id: 'orn-006',
            name: 'American Diamond (AD) Tennis Bangles (Set of 4)',
            category: 'bangles',
            categoryName: 'Bangles & Kadas',
            image: '/images/ornaments/diamond_bangles.jpg',
            rentalPrice: 750,
            priceUnit: 'day',
            stock: 4,
            quantity: 1,
            fromDate: toISO(threeDaysAgo),
            toDate: toISO(yesterday),
            formattedFrom: formatSeedDate(threeDaysAgo),
            formattedTo: formatSeedDate(yesterday),
            rentalDays: 2,
            subtotal: 1500,
            totalAmount: 1500,
          },
        ],
        subtotal: 1500,
        depositAmount: 0,
        totalAmount: 1500,
      },

      // 6. Riya Thomas (Kottayam) - Handed Over, Due Tomorrow
      {
        bookingId: 'BK-230495',
        txnId: 'TXN-192045',
        bookingTime: '11:30 AM',
        createdAt: yesterday.toISOString(),
        status: 'Handed Over',
        pickupStatus: 'collected',
        customer: {
          name: 'Riya Thomas',
          phone: '+91 96331 82740',
          location: 'Kanjikuzhy, Kottayam',
        },
        items: [
          {
            id: 'orn-004',
            name: 'Bridal Gold-Plated Chandbali Jhumka Earrings',
            category: 'earrings',
            categoryName: 'Earrings & Jhumkas',
            image: '/images/ornaments/jhumka_earrings.jpg',
            rentalPrice: 650,
            priceUnit: 'day',
            stock: 7,
            quantity: 1,
            fromDate: toISO(yesterday),
            toDate: toISO(tomorrow),
            formattedFrom: formatSeedDate(yesterday),
            formattedTo: formatSeedDate(tomorrow),
            rentalDays: 2,
            subtotal: 1300,
            totalAmount: 1300,
          },
        ],
        subtotal: 1300,
        depositAmount: 0,
        totalAmount: 1300,
      },

      // 7. Aarathi Pillai (Alappuzha) - Handed Over, Overdue ETR
      {
        bookingId: 'BK-241093',
        txnId: 'TXN-837492',
        bookingTime: '2:15 PM',
        createdAt: fourDaysAgo.toISOString(),
        status: 'Handed Over',
        pickupStatus: 'collected',
        customer: {
          name: 'Aarathi Pillai',
          phone: '+91 95440 61293',
          location: 'Mullakkal, Alappuzha',
        },
        items: [
          {
            id: 'orn-011',
            name: 'South Indian Bridal Hair Jada & Pins',
            category: 'headpieces',
            categoryName: 'Maang Tikka & Hair',
            image: '/images/ornaments/hair_jada.jpg',
            rentalPrice: 950,
            priceUnit: 'day',
            stock: 4,
            quantity: 1,
            fromDate: toISO(fourDaysAgo),
            toDate: toISO(twoDaysAgo),
            formattedFrom: formatSeedDate(fourDaysAgo),
            formattedTo: formatSeedDate(twoDaysAgo),
            rentalDays: 2,
            subtotal: 1900,
            totalAmount: 1900,
          },
        ],
        subtotal: 1900,
        depositAmount: 0,
        totalAmount: 1900,
      },

      // 8. Lakshmi Priya (Palakkad) - Returned / Completed
      {
        bookingId: 'BK-310492',
        txnId: 'TXN-902184',
        bookingTime: '4:20 PM',
        createdAt: sixDaysAgo.toISOString(),
        status: 'Returned',
        pickupStatus: 'collected',
        customer: {
          name: 'Lakshmi Priya',
          phone: '+91 94951 30294',
          location: 'Kalpathy, Palakkad',
        },
        items: [
          {
            id: 'orn-002',
            name: 'Antique Temple Lakshmi Long Haram',
            category: 'necklaces',
            categoryName: 'Necklaces & Chokers',
            image: '/images/ornaments/temple_haram.jpg',
            rentalPrice: 1650,
            priceUnit: 'day',
            stock: 5,
            quantity: 1,
            fromDate: toISO(sixDaysAgo),
            toDate: toISO(fourDaysAgo),
            formattedFrom: formatSeedDate(sixDaysAgo),
            formattedTo: formatSeedDate(fourDaysAgo),
            rentalDays: 2,
            returnStatus: 'returned',
            returnedAt: fourDaysAgo.toISOString(),
            subtotal: 3300,
            totalAmount: 3300,
          },
        ],
        subtotal: 3300,
        depositAmount: 0,
        totalAmount: 3300,
      },

      // 9. Nandini Raj (Kannur) - Returned / Completed
      {
        bookingId: 'BK-319204',
        txnId: 'TXN-748291',
        bookingTime: '1:45 PM',
        createdAt: eightDaysAgo.toISOString(),
        status: 'Returned',
        pickupStatus: 'collected',
        customer: {
          name: 'Nandini Raj',
          phone: '+91 98952 44019',
          location: 'Thalassery, Kannur',
        },
        items: [
          {
            id: 'orn-010',
            name: 'Silver-Finish Bridal Payal (Anklet Pair)',
            category: 'waistbands',
            categoryName: 'Waistbands & Anklets',
            image: '/images/ornaments/payal_anklet.jpg',
            rentalPrice: 450,
            priceUnit: 'day',
            stock: 8,
            quantity: 1,
            fromDate: toISO(eightDaysAgo),
            toDate: toISO(fiveDaysAgo),
            formattedFrom: formatSeedDate(eightDaysAgo),
            formattedTo: formatSeedDate(fiveDaysAgo),
            rentalDays: 3,
            returnStatus: 'returned',
            returnedAt: fiveDaysAgo.toISOString(),
            subtotal: 1350,
            totalAmount: 1350,
          },
        ],
        subtotal: 1350,
        depositAmount: 0,
        totalAmount: 1350,
      },

      // 10. Kavya Suresh (Kollam) - Returned / Completed
      {
        bookingId: 'BK-328401',
        txnId: 'TXN-512039',
        bookingTime: '10:30 AM',
        createdAt: twelveDaysAgo.toISOString(),
        status: 'Returned',
        pickupStatus: 'collected',
        customer: {
          name: 'Kavya Suresh',
          phone: '+91 97471 19283',
          location: 'Chinnakada, Kollam',
        },
        items: [
          {
            id: 'orn-012',
            name: 'Statement Emerald & AD Cocktail Ring',
            category: 'rings',
            categoryName: 'Rings & Hathphool',
            image: '/images/ornaments/cocktail_ring.jpg',
            rentalPrice: 350,
            priceUnit: 'day',
            stock: 9,
            quantity: 2,
            fromDate: toISO(twelveDaysAgo),
            toDate: toISO(tenDaysAgo),
            formattedFrom: formatSeedDate(twelveDaysAgo),
            formattedTo: formatSeedDate(tenDaysAgo),
            rentalDays: 2,
            returnStatus: 'returned',
            returnedAt: tenDaysAgo.toISOString(),
            subtotal: 1400,
            totalAmount: 1400,
          },
        ],
        subtotal: 1400,
        depositAmount: 0,
        totalAmount: 1400,
      },
    ];

    return seedData;
};

const getInitialBookings = () => initBookingsIfNeeded(createSeedBookings);

export default function AdminLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [bookings, setBookings] = useState(getInitialBookings);
  const location = useLocation();
  const [prevPath, setPrevPath] = useState(location.pathname);

  // Close mobile sidebar on route change without effect cascading render
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setIsMobileOpen(false);
  }

  const loadBookings = () => {
    setBookings(getInitialBookings());
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    const stored = getBookings();
    const updated = stored.map((b) => {
      if (b.bookingId === bookingId) {
        const isCollected = newStatus === 'Handed Over' || newStatus === 'Completed';
        return {
          ...b,
          status: newStatus,
          pickupStatus: isCollected ? 'collected' : 'uncollected',
        };
      }
      return b;
    });
    saveBookings(updated);
    setBookings(updated);
  };

  useEffect(() => {
    const handleStorage = () => {
      setBookings(getBookings());
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener(BOOKINGS_UPDATED_EVENT, handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(BOOKINGS_UPDATED_EVENT, handleStorage);
    };
  }, []);

  // Compute uncollected / undelivered items count
  const undeliveredCount = bookings.filter(
    (b) => b.pickupStatus === 'uncollected' || b.status === 'Confirmed'
  ).length;

  // Compute ETR returns due today or overdue
  const todayISO = new Date().toISOString().split('T')[0];
  const etrDueCount = bookings.reduce((count, b) => {
    if (b.status === 'Returned' || b.status === 'Completed') return count;
    const dueItems = (b.items || []).filter((item) => {
      if (item.returnStatus === 'returned') return false;
      const retDate = item.toDate ? item.toDate.slice(0, 10) : todayISO;
      return retDate <= todayISO;
    });
    return count + dueItems.length;
  }, 0);

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 flex font-sans selection:bg-amber-500 selection:text-white">
      {/* Responsive Admin Sidebar */}
      <AdminSidebar
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        bookingsCount={bookings.filter((b) => b.status === 'Confirmed').length}
        undeliveredCount={undeliveredCount}
        etrDueCount={etrDueCount}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Hamburger Button for Mobile */}
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              title="Open Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Portal Title */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base text-stone-900">
                Owner Portal
              </span>
            </div>
          </div>

          {/* Right Top Actions */}
          <div className="flex items-center gap-2.5">
            {/* Owner Avatar */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-stone-900 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                OP
              </div>
              <div className="hidden md:block text-left">
                <span className="text-xs font-bold text-stone-900 block leading-tight">
                  Manager
                </span>
                <span className="text-[10px] text-stone-400 font-medium block">
                  Owner Admin
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          <Outlet context={{ bookings, loadBookings, undeliveredCount, updateBookingStatus }} />
        </main>
      </div>
    </div>
  );
}
