/* =====================================================
   Ranchi Pathology — Shared Components
   Reusable HTML generators for Navbar, Footer, Icons
   ===================================================== */

const Components = (() => {

  /* ─── Brand Logo ─── */
  function logoSVG(size = 64) {
    return `<img src="/assets/images/logo.png" alt="Ranchi Pathology" style="height:${size}px;width:auto;max-width:100%;object-fit:contain;display:block;background:transparent;">`;
  }

  /* ─── Icons (Lucide-style minimal SVGs) ─── */
  const icons = {
    search: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>',
    menu: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18"/></svg>',
    close: '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    phone: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>',
    mapPin: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    calendar: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    user: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    home: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
    flask: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 3h6v5.17l4.73 7.1A2 2 0 0118.05 19H5.95a2 2 0 01-1.68-3.73L9 8.17V3z"/><path d="M9 3h6"/></svg>',
    package: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>',
    tag: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><circle cx="7" cy="7" r="1"/></svg>',
    shield: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    truck: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    fileText: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
    download: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
    check: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',
    plus: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    trash: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>',
    edit: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    eye: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    bell: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>',
    settings: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
    logout: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
    barChart: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>',
    dollarSign: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>',
    send: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    arrowLeft: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    arrowRight: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    chevronDown: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    filter: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>',
    refresh: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>',
    image: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    upload: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
    qrCode: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v3h-3M14 20h3M20 20h0"/></svg>',
    droplet: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/></svg>',
    activity: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    heartPulse: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 7.65l.77.77L12 20.65l7.65-7.65.77-.77a5.4 5.4 0 000-7.65z"/><path d="M3.5 12h6l1-3 2 6 1-3h6.5"/></svg>',
    clipboard: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
    heart: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>',
    userCheck: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M17 11l2 2 4-4"/></svg>',
    users: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>',
    list: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    building: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/></svg>',
  };

  function icon(name, size = 20) {
    if (!name) return icons.flask;
    if (icons[name]) return icons[name];
    const camel = String(name).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    return icons[camel] || icons.flask;
  }

  function getCartCount() {
    try {
      const raw = localStorage.getItem('rp_cart');
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.length : 0;
    } catch {
      return 0;
    }
  }

  function updateCartBadge() {
    const count = getCartCount();
    document.querySelectorAll('.js-mobile-cart-badge').forEach(el => {
      el.textContent = String(count);
      el.classList.toggle('visible', count > 0);
    });
  }

  /* ─── Customer Navbar + Mobile App Bottom Bar ─── */
  function customerNavbar(activePage = '') {
    const cartCount = getCartCount();
    return `
    <nav class="navbar" role="navigation" aria-label="Main Navigation">
      <div class="container navbar-inner">
        <a href="/" class="navbar-brand" aria-label="Ranchi Pathology Home">
          ${logoSVG(60)}
        </a>
        <div class="navbar-links">
          <a href="/" class="${activePage === 'home' ? 'active' : ''}">Home</a>
          <a href="/tests.html" class="${activePage === 'tests' ? 'active' : ''}">Tests</a>
          <a href="/packages.html" class="${activePage === 'packages' ? 'active' : ''}">Packages</a>
          <a href="/offers.html" class="${activePage === 'offers' ? 'active' : ''}">Offers</a>
          <a href="/about.html" class="${activePage === 'about' ? 'active' : ''}">About</a>
          <a href="/contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a>
        </div>
        <div class="navbar-actions">
          <a href="/contact.html" class="btn btn-primary btn-sm"><span>Contact Us</span></a>
          <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">${icon('menu')}</button>
        </div>
      </div>
    </nav>

    <div class="mobile-menu" id="mobile-menu">
      <div class="mobile-menu-panel">
        <button class="mobile-menu-close" id="mobile-menu-close" aria-label="Close menu">${icon('close')}</button>
        <div class="navbar-brand" style="margin-bottom:1rem">
          ${logoSVG(56)}
        </div>
        <div class="mobile-menu-links">
          <a href="/">Home</a>
          <a href="/tests.html">Tests</a>
          <a href="/packages.html">Packages</a>
          <a href="/offers.html">Offers</a>
          <a href="/booking.html">Book a Test</a>
          <a href="/track-booking.html">Track Booking</a>
          <a href="/reports.html">Reports</a>
          <a href="/about.html">About Us</a>
          <a href="/contact.html">Contact Us</a>
        </div>
      </div>
    </div>

    <nav class="mobile-bottom-nav" aria-label="Mobile Bottom Navigation">
      <a href="/" class="${activePage === 'home' ? 'active' : ''}">
        ${icon('home')}
        <span>Home</span>
      </a>
      <a href="/tests.html" class="${activePage === 'tests' ? 'active' : ''}">
        ${icon('flask')}
        <span>Tests</span>
      </a>
      <a href="/packages.html" class="${activePage === 'packages' ? 'active' : ''}">
        ${icon('package')}
        <span>Packages</span>
      </a>
      <a href="/booking.html" class="${activePage === 'booking' ? 'active' : ''}">
        <span class="mobile-nav-cart-wrap">
          ${icon('calendar')}
          <span class="mobile-nav-badge js-mobile-cart-badge ${cartCount > 0 ? 'visible' : ''}">${cartCount}</span>
        </span>
        <span>Book</span>
      </a>
      <a href="/track-booking.html" class="${activePage === 'track' ? 'active' : ''}">
        ${icon('activity')}
        <span>Track</span>
      </a>
    </nav>`;
  }

  /* ─── Customer Footer ─── */
  function customerFooter() {
    return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">${logoSVG(76)}</div>
            <p class="footer-desc">Reliable diagnostic testing, convenient bookings and trusted healthcare services across Jharkhand.</p>
            <p style="font-size:var(--fs-sm);opacity:0.7">Branches: Chandwa · Lohardaga · Ranchi</p>
          </div>
          <div>
            <h4 class="footer-title">Quick Links</h4>
            <div class="footer-links">
              <a href="/tests.html">All Tests</a>
              <a href="/packages.html">Health Packages</a>
              <a href="/offers.html">Offers</a>
              <a href="/booking.html">Book a Test</a>
              <a href="/track-booking.html">Track Booking</a>
              <a href="/reports.html">My Reports</a>
            </div>
          </div>
          <div>
            <h4 class="footer-title">Company</h4>
            <div class="footer-links">
              <a href="/about.html">About Us</a>
              <a href="/contact.html">Contact Us</a>
              <a href="/privacy.html">Privacy Policy</a>
              <a href="/terms.html">Terms & Conditions</a>
            </div>
          </div>
          <div>
            <h4 class="footer-title">Contact</h4>
            <div class="footer-links">
              <p style="font-size:var(--fs-sm)">Chandwa · Lohardaga · Ranchi</p>
              <p style="font-size:var(--fs-sm);margin-top:0.5rem">Jharkhand, India</p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Ranchi Pathology. All rights reserved.</span>
          <span>
            Made by <a href="https://wa.me/916204522977" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);font-weight:700;text-decoration:underline;">Sanu Kumar</a>
          </span>
          <span>
            <a href="/privacy.html" style="color:inherit;margin-right:1rem">Privacy</a>
            <a href="/terms.html" style="color:inherit">Terms</a>
          </span>
        </div>
      </div>
    </footer>`;
  }

  /* ─── Shared Testing Lab Helpers ─── */
  const LAB_OPTIONS = [
    { key: 'ranchi_pathology', label: 'Ranchi Pathology', logo: '/assets/images/logo.png?v=20261215e' },
    { key: 'thyrocare', label: 'Thyrocare', logo: '/assets/images/thyrocare-logo.png?v=20261215e' },
    { key: 'lal_pathlabs', label: 'Dr Lal PathLabs', logo: '/assets/images/lal-pathlabs-logo.png?v=20261215e' },
  ];

  function getSelectedLab() {
    const v = localStorage.getItem('rp_selected_lab') || 'ranchi_pathology';
    return LAB_OPTIONS.some(l => l.key === v) ? v : 'ranchi_pathology';
  }

  function setSelectedLab(labKey) {
    const valid = LAB_OPTIONS.some(l => l.key === labKey) ? labKey : 'ranchi_pathology';
    localStorage.setItem('rp_selected_lab', valid);
    return valid;
  }

  function getLabLabel(labKey) {
    const found = LAB_OPTIONS.find(l => l.key === labKey);
    return found ? found.label : 'Ranchi Pathology';
  }

  function getLabPrice(item, type = 'test', labKey = getSelectedLab()) {
    if (!item) return 0;
    if (labKey === 'thyrocare' && item.thyrocare_price !== null && item.thyrocare_price !== undefined && item.thyrocare_price !== '') {
      return Number(item.thyrocare_price);
    }
    if (labKey === 'lal_pathlabs' && item.lalpath_price !== null && item.lalpath_price !== undefined && item.lalpath_price !== '') {
      return Number(item.lalpath_price);
    }
    if (type === 'package') {
      return Number(item.offer_price ?? item.price ?? 0);
    }
    return Number(item.discounted_price !== null && item.discounted_price !== undefined ? item.discounted_price : (item.price ?? 0));
  }

  function renderLabSelector(containerOrId, onChange) {
    const el = typeof containerOrId === 'string' ? document.getElementById(containerOrId) : containerOrId;
    if (!el) return;
    const current = getSelectedLab();
    const currentLabel = getLabLabel(current);
    el.innerHTML = `
      <div class="lab-selector-box">
        <div class="lab-selector-header">
          <div class="lab-selector-title">${icon('flask')} <span>Select Testing Lab</span></div>
          <span class="badge badge-blue" style="font-size:10px;">Prices update per lab</span>
        </div>
        <div class="lab-selector-grid">
          ${LAB_OPTIONS.map(lab => `
            <button type="button" class="lab-pill-btn ${lab.key === current ? 'active' : ''}" data-lab-key="${lab.key}">
              <img src="${lab.logo}" alt="${lab.label}">
              <span>${lab.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="lab-report-notice">
          ${icon('shield')}
          <span>Your sample will be tested at <strong>${currentLabel}</strong> and your report will be generated by <strong>${currentLabel}</strong>.</span>
        </div>
      </div>
    `;
    el.querySelectorAll('.lab-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = setSelectedLab(btn.dataset.labKey);
        renderLabSelector(el, onChange);
        if (typeof onChange === 'function') onChange(next);
      });
    });
  }

  function openItemDetailsModal(item, type = 'test', opts = {}) {
    if (!item) return;
    let overlay = document.getElementById('rp-item-detail-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'rp-item-detail-overlay';
      overlay.className = 'modal-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    }

    const esc = (s) => (window.UI && UI.escapeHtml) ? UI.escapeHtml(s) : String(s || '');
    const fmt = (n) => (window.UI && UI.formatCurrency) ? UI.formatCurrency(n) : `₹${Number(n || 0)}`;

    const renderBody = () => {
      const activeLab = getSelectedLab();
      const activeLabLabel = getLabLabel(activeLab);
      const inCart = typeof opts.isInCart === 'function' ? opts.isInCart(item, type) : false;

      const labRowsHtml = LAB_OPTIONS.map(lab => {
        const labPrice = getLabPrice(item, type, lab.key);
        const hasCustom = (lab.key === 'ranchi_pathology')
          || (lab.key === 'thyrocare' && item.thyrocare_price !== null && item.thyrocare_price !== undefined && item.thyrocare_price !== '')
          || (lab.key === 'lal_pathlabs' && item.lalpath_price !== null && item.lalpath_price !== undefined && item.lalpath_price !== '');
        return `
          <button type="button" class="detail-lab-row ${lab.key === activeLab ? 'active' : ''}" data-detail-lab="${lab.key}">
            <div class="detail-lab-left">
              <img src="${lab.logo}" alt="${esc(lab.label)}">
              <div>
                <div class="detail-lab-name">${esc(lab.label)} ${lab.key === activeLab ? '<span class="badge badge-blue" style="font-size:10px;margin-left:4px;">Selected</span>' : ''}</div>
                <div class="detail-lab-sub">${hasCustom ? 'Lab-specific rate' : 'Standard diagnostic rate'}</div>
              </div>
            </div>
            <div class="detail-lab-price">${fmt(labPrice)}</div>
          </button>
        `;
      }).join('');

      let metaHtml = '';
      if (type === 'test') {
        const fasting = Number(item.fasting_required) === 1 || item.fasting_required === true;
        metaHtml = `
          <div class="detail-meta-grid">
            <div class="detail-meta-box"><span>Sample Type</span><strong>${esc(item.sample_type || 'Blood')}</strong></div>
            <div class="detail-meta-box"><span>Report Time</span><strong>${esc(item.report_time || '24 hours')}</strong></div>
            <div class="detail-meta-box"><span>Fasting</span><strong>${fasting ? `Yes (${item.fasting_hours || 8} hrs)` : 'No fasting required'}</strong></div>
            <div class="detail-meta-box"><span>Home Collection</span><strong>${Number(item.home_collection_available) !== 0 ? 'Available' : 'Branch Only'}</strong></div>
          </div>
          ${item.preparation ? `<div class="lab-report-notice" style="margin-top:10px;background:#f8f9ff;">${icon('clipboard')}<span><strong>Preparation:</strong> ${esc(item.preparation)}</span></div>` : ''}
        `;
      } else {
        const tests = Array.isArray(item.tests) ? item.tests : [];
        const testCount = item.test_count || tests.length;
        metaHtml = `
          <div class="detail-meta-grid">
            <div class="detail-meta-box"><span>Included Tests</span><strong>${testCount} Diagnostic Tests</strong></div>
            <div class="detail-meta-box"><span>Home Collection</span><strong>${Number(item.home_collection_available) !== 0 ? 'Available' : 'Branch Only'}</strong></div>
          </div>
          ${tests.length ? `
            <div style="margin-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--navy);">Tests Included in This Package</div>
              <div class="detail-included-list">
                ${tests.map(t => `
                  <div class="detail-included-row">
                    <span style="font-weight:600;color:var(--dark-text);">${esc(t.name || t)}</span>
                    <span style="color:var(--muted);flex-shrink:0;">${esc(t.sample_type || 'Blood')} · ${esc(t.report_time || '24h')}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        `;
      }

      overlay.innerHTML = `
        <div class="modal item-detail-modal">
          <div class="modal-header">
            <div>
              <span class="badge badge-blue" style="font-size:10px;margin-bottom:4px;">
                ${type === 'package' ? 'Health Checkup Package' : `Lab Test${item.test_code ? ' · ' + esc(item.test_code) : ''}`}
              </span>
              <h3 class="modal-title" style="margin:0;">${esc(item.name)}</h3>
            </div>
            <button type="button" class="modal-close" id="rp-detail-close" aria-label="Close">&times;</button>
          </div>
          <div class="modal-body" style="max-height:72vh;overflow-y:auto;">
            ${item.description ? `<p style="font-size:var(--fs-sm);color:var(--muted);margin-bottom:12px;line-height:1.5;">${esc(item.description)}</p>` : ''}

            <div style="font-size:12px;font-weight:700;color:var(--navy);text-transform:uppercase;letter-spacing:0.04em;">All Lab Prices (Tap to Select Lab)</div>
            <div class="detail-lab-list">${labRowsHtml}</div>

            <div class="lab-report-notice" style="margin-top:10px;">
              ${icon('shield')}
              <span>Your sample will be tested at <strong>${esc(activeLabLabel)}</strong> and your report will be generated by <strong>${esc(activeLabLabel)}</strong>.</span>
            </div>

            ${metaHtml}
          </div>
          <div class="modal-footer" style="justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:10px;color:var(--muted);font-weight:700;text-transform:uppercase;">Selected (${esc(activeLabLabel)})</div>
              <div style="font-size:18px;font-weight:800;color:var(--navy);font-variant-numeric:tabular-nums;">${fmt(getLabPrice(item, type, activeLab))}</div>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-secondary" id="rp-detail-cancel">Close</button>
              ${typeof opts.onToggleCart === 'function' ? `
                <button type="button" class="btn ${inCart ? 'btn-secondary' : 'btn-primary'}" id="rp-detail-cart-btn">
                  ${inCart ? `${icon('check')} <span>In Cart (Remove)</span>` : `${icon('plus')} <span>Add to Booking</span>`}
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;

      overlay.querySelector('#rp-detail-close')?.addEventListener('click', () => overlay.classList.remove('open'));
      overlay.querySelector('#rp-detail-cancel')?.addEventListener('click', () => overlay.classList.remove('open'));
      overlay.querySelectorAll('[data-detail-lab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = setSelectedLab(btn.dataset.detailLab);
          if (typeof opts.onLabChange === 'function') opts.onLabChange(next);
          renderBody();
        });
      });
      overlay.querySelector('#rp-detail-cart-btn')?.addEventListener('click', () => {
        if (typeof opts.onToggleCart === 'function') opts.onToggleCart(item, type);
        renderBody();
      });
    };

    renderBody();
    overlay.classList.add('open');
  }

  async function loadScriptOnce(src) {
    if (document.querySelector(`script[src="${src}"]`)) {
      if (window.jspdf) return;
    }
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Failed to load PDF library'));
      document.head.appendChild(s);
    });
  }

  function loadLogoDataUrl() {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 520;
          canvas.height = img.naturalHeight || 198;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve({
            dataUrl: canvas.toDataURL('image/png'),
            ratio: canvas.width / Math.max(1, canvas.height),
          });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = '/assets/images/logo.png?v=20261215e';
    });
  }

  async function generateInvoicePDF({ booking, branch = {}, items = [], payment = null } = {}) {
    if (!booking || !booking.booking_id) {
      if (window.UI && UI.toast) UI.toast('Booking details unavailable for invoice.', 'error');
      return;
    }

    const fmtRs = (n) => `Rs. ${Number(n || 0).toFixed(2)}`;
    const labName = getLabLabel(booking.selected_lab);
    const branchName = branch.name || booking.branch_name || 'Ranchi Pathology';
    const branchAddr = [branch.address, branch.city].filter(Boolean).join(', ') || 'Jharkhand';
    const payStatus = String(booking.payment_status || payment?.status || 'pending').toUpperCase();
    const invNo = `INV-${booking.booking_id}`;
    const todayStr = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    try {
      await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
      const jsPDF = window.jspdf && window.jspdf.jsPDF;
      if (!jsPDF) throw new Error('jsPDF unavailable');

      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 40;
      let y = 36;

      // Logo
      const logo = await loadLogoDataUrl();
      if (logo && logo.dataUrl) {
        const logoH = 48;
        const logoW = Math.min(180, logoH * logo.ratio);
        doc.addImage(logo.dataUrl, 'PNG', margin, y, logoW, logoH);
      } else {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor(0, 62, 151);
        doc.text('Ranchi Pathology', margin, y + 26);
      }

      // Invoice Header Right
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(0, 62, 151);
      doc.text('DIAGNOSTIC INVOICE', pageW - margin, y + 16, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(67, 70, 83);
      doc.text(`Invoice No: ${invNo}`, pageW - margin, y + 32, { align: 'right' });
      doc.text(`Date: ${todayStr}`, pageW - margin, y + 45, { align: 'right' });
      doc.text(`Payment: ${payStatus}`, pageW - margin, y + 58, { align: 'right' });

      y += 74;
      doc.setDrawColor(0, 62, 151);
      doc.setLineWidth(1.5);
      doc.line(margin, y, pageW - margin, y);
      y += 18;

      // Patient & Branch Columns
      doc.setFillColor(239, 244, 255);
      doc.roundedRect(margin, y, pageW - margin * 2, 84, 6, 6, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(0, 62, 151);
      doc.text('BILLED TO / PATIENT', margin + 12, y + 16);
      doc.text('DIAGNOSTIC CENTER & LAB', margin + 275, y + 16);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(4, 28, 54);
      const ageGender = [booking.patient_age ? `${booking.patient_age}y` : '', booking.patient_gender || ''].filter(Boolean).join(', ');
      doc.text(`${booking.patient_name || 'Patient'}${ageGender ? ` (${ageGender})` : ''}`, margin + 12, y + 32);
      doc.text(`Phone: ${booking.patient_phone || '—'}`, margin + 12, y + 46);
      doc.text(`Booking ID: ${booking.booking_id}`, margin + 12, y + 60);
      doc.text(`Appt: ${booking.appointment_date || ''} ${booking.appointment_time || ''}`, margin + 12, y + 74);

      doc.text(branchName, margin + 275, y + 32);
      doc.text(branchAddr.slice(0, 42), margin + 275, y + 46);
      doc.text(`Testing & Report Lab: ${labName}`, margin + 275, y + 60);
      doc.text(`Mode: ${booking.appointment_type === 'home_collection' ? 'Home Collection' : 'Branch Visit'}`, margin + 275, y + 74);

      y += 104;

      // Table Header
      doc.setFillColor(0, 62, 151);
      doc.rect(margin, y, pageW - margin * 2, 24, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(255, 255, 255);
      doc.text('#', margin + 8, y + 15);
      doc.text('Test / Package', margin + 30, y + 15);
      doc.text('Type', margin + 290, y + 15);
      doc.text('Price', pageW - margin - 130, y + 15, { align: 'right' });
      doc.text('Disc.', pageW - margin - 70, y + 15, { align: 'right' });
      doc.text('Amount', pageW - margin - 8, y + 15, { align: 'right' });
      y += 24;

      // Table Rows
      const safeItems = Array.isArray(items) && items.length
        ? items
        : [{ item_name: 'Diagnostic Services', item_type: 'test', unit_price: booking.subtotal || booking.total_amount || 0, discount: 0, total_price: booking.subtotal || booking.total_amount || 0 }];

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(4, 28, 54);
      safeItems.forEach((it, idx) => {
        if (y > 720) {
          doc.addPage();
          y = 40;
        }
        if (idx % 2 === 1) {
          doc.setFillColor(248, 249, 255);
          doc.rect(margin, y, pageW - margin * 2, 22, 'F');
        }
        const name = String(it.item_name || it.name || 'Item').slice(0, 46);
        const typeLabel = it.item_type === 'package' ? 'Package' : 'Lab Test';
        const unitP = Number(it.unit_price ?? it.total_price ?? 0);
        const discP = Number(it.discount ?? 0);
        const netP = Number(it.total_price ?? unitP);

        doc.text(String(idx + 1), margin + 8, y + 15);
        doc.text(name, margin + 30, y + 15);
        doc.text(typeLabel, margin + 290, y + 15);
        doc.text(fmtRs(unitP), pageW - margin - 130, y + 15, { align: 'right' });
        doc.text(discP > 0 ? `-${fmtRs(discP)}` : '-', pageW - margin - 70, y + 15, { align: 'right' });
        doc.text(fmtRs(netP), pageW - margin - 8, y + 15, { align: 'right' });
        y += 22;
      });

      y += 14;
      const boxX = pageW - margin - 220;
      const subtotal = Number(booking.subtotal ?? booking.total_amount ?? 0);
      const homeChg = Number(booking.home_collection_charge ?? 0);
      const discAmt = Number(booking.discount_amount ?? 0);
      const totalAmt = Number(booking.total_amount ?? subtotal + homeChg - discAmt);

      doc.setFontSize(9.5);
      doc.setTextColor(67, 70, 83);
      doc.text('Subtotal:', boxX, y);
      doc.text(fmtRs(subtotal), pageW - margin, y, { align: 'right' });
      y += 16;
      doc.text('Home Collection:', boxX, y);
      doc.text(homeChg > 0 ? fmtRs(homeChg) : 'FREE', pageW - margin, y, { align: 'right' });
      y += 16;
      if (discAmt > 0) {
        doc.setTextColor(16, 125, 72);
        doc.text(`Coupon (${booking.coupon_code || 'DISCOUNT'}):`, boxX, y);
        doc.text(`-${fmtRs(discAmt)}`, pageW - margin, y, { align: 'right' });
        y += 16;
      }

      doc.setDrawColor(195, 198, 213);
      doc.line(boxX, y, pageW - margin, y);
      y += 18;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(0, 62, 151);
      doc.text('Total Amount:', boxX, y);
      doc.text(fmtRs(totalAmt), pageW - margin, y, { align: 'right' });

      // Footer
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(115, 119, 132);
      doc.text('This is a computer-generated invoice from Ranchi Pathology. Thank you for choosing us.', pageW / 2, 800, { align: 'center' });

      doc.save(`Ranchi-Pathology-Invoice-${booking.booking_id}.pdf`);
      if (window.UI && UI.toast) UI.toast('Invoice PDF downloaded!', 'success');
    } catch (err) {
      // Printable fallback if CDN blocked
      const win = window.open('', '_blank', 'width=800,height=900');
      if (!win) {
        if (window.UI && UI.toast) UI.toast(err.message || 'Could not generate PDF invoice', 'error');
        return;
      }
      const escHtml = (s) => (window.UI && UI.escapeHtml) ? UI.escapeHtml(s) : String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      win.document.write(`<!DOCTYPE html><html><head><title>${escHtml(invNo)}</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#041c36;}table{width:100%;border-collapse:collapse;margin-top:20px;}th,td{border:1px solid #d3e4ff;padding:8px;text-align:left;font-size:13px;}th{background:#003e97;color:#fff;}</style></head><body><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #003e97;padding-bottom:14px;"><img src="/assets/images/logo.png?v=20261215e" style="height:54px;"><div><h2 style="margin:0;color:#003e97;">DIAGNOSTIC INVOICE</h2><div>${escHtml(invNo)} · ${escHtml(todayStr)}</div></div></div><p><strong>Patient:</strong> ${escHtml(booking.patient_name || '')} (${escHtml(booking.patient_phone || '')})<br><strong>Branch:</strong> ${escHtml(branchName)} · <strong>Lab:</strong> ${escHtml(labName)}</p><table><thead><tr><th>Item</th><th>Type</th><th>Amount</th></tr></thead><tbody>${(items || []).map(i => `<tr><td>${escHtml(i.item_name || i.name)}</td><td>${escHtml(i.item_type || 'test')}</td><td>${escHtml(fmtRs(i.total_price || 0))}</td></tr>`).join('')}</tbody></table><h3 style="text-align:right;color:#003e97;">Total: ${escHtml(fmtRs(booking.total_amount || 0))}</h3><script>window.onload=()=>window.print();<\/script></body></html>`);
      win.document.close();
    }
  }

  return {
    logoSVG,
    icon,
    icons,
    customerNavbar,
    customerFooter,
    updateCartBadge,
    LAB_OPTIONS,
    getSelectedLab,
    setSelectedLab,
    getLabLabel,
    getLabPrice,
    renderLabSelector,
    openItemDetailsModal,
    generateInvoicePDF,
  };
})();
window.Components = Components;
