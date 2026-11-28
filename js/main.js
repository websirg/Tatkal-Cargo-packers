/* ==========================================================================
   Tatkal Cargo Packers & Movers — Interactive Site Logic & Media Registry
   Note: To add more photos or muted videos later, append entries to
   GALLERY_ITEMS or VIDEO_REELS below and place files in assets/photos or assets/videos.
   ========================================================================== */

const BUSINESS = {
  name: 'Tatkal Cargo Packers & Movers',
  proprietor: 'Mr. Kapoor Chandra Sahu',
  phoneDisplay: '+91 99303 62425',
  phoneRaw: '919930362425',
  email: 'tatkalcargopackersmovers@gmail.com',
  address: 'Kamothe, Juhi Gaon, Hanuman Mandir, Gala No. 4, Near Mansarovar Railway Station',
};

const GALLERY_ITEMS = [
  {
    src: 'assets/photos/office-cartons-hero.jpg',
    cat: 'commercial',
    label: 'Office & Commercial',
    title: 'Uniformly Sealed & Labeled Carton Fleet',
    wide: true,
  },
  {
    src: 'assets/photos/truck-wrapped-furniture.jpg',
    cat: 'furniture',
    label: 'Home Relocation',
    title: 'Multi-Layer Red & Blue Stretch-Wrapped Appliances',
  },
  {
    src: 'assets/photos/wooden-crate-heavy.jpg',
    cat: 'crates',
    label: 'Wooden Crating',
    title: 'Heavy-Duty Custom Timber Crate for Fragile Cargo',
  },
  {
    src: 'assets/photos/scooty-bubble-wrap.jpg',
    cat: 'vehicles',
    label: 'Two-Wheeler Care',
    title: 'Full Foam & Bubble Cushion Wrap for Scooty',
  },
  {
    src: 'assets/photos/sofa-living-room.jpg',
    cat: 'furniture',
    label: 'Furniture Shield',
    title: 'Luxury Sofa & Cabinet Corrugated Protection',
    wide: true,
  },
  {
    src: 'assets/photos/container-loaded-crated.jpg',
    cat: 'fleet',
    label: 'Closed Container',
    title: 'Weather-Sealed Container Loaded with Timber Crates',
  },
  {
    src: 'assets/photos/tv-fragile-packing.jpg',
    cat: 'furniture',
    label: 'Fragile Electronics',
    title: 'Custom Corrugated + Bubble Shield for LED & Glass',
  },
  {
    src: 'assets/photos/car-carrier-double.jpg',
    cat: 'vehicles',
    label: 'Car Carrier',
    title: 'Dedicated Double-Deck Enclosed Car Transport',
  },
  {
    src: 'assets/photos/wardrobe-red-team.jpg',
    cat: 'furniture',
    label: 'Trained Crew',
    title: 'On-Site Handling by Experienced Packing Team',
  },
  {
    src: 'assets/photos/dining-table-wrap.jpg',
    cat: 'furniture',
    label: 'Glass & Wood',
    title: 'Scratch-Free Table Top & Corner Cushioning',
  },
  {
    src: 'assets/photos/scooty-outdoor-ready.jpg',
    cat: 'vehicles',
    label: 'Bike Dispatch',
    title: 'Cardboard + Stretch Sealed Two-Wheeler Ready to Load',
  },
  {
    src: 'assets/photos/appliances-dispatch-ready.jpg',
    cat: 'commercial',
    label: 'Inventory Staging',
    title: 'Numbered & Taped Household Goods Ready for Pickup',
    wide: true,
  },
  {
    src: 'assets/photos/container-yellow-maroon.jpg',
    cat: 'fleet',
    label: 'Container Dispatch',
    title: 'Closed-Body Container Alignment & Strapping',
  },
  {
    src: 'assets/photos/wooden-headboard-foam.jpg',
    cat: 'furniture',
    label: 'Carved Furniture',
    title: 'Edge-Protected Wooden Bed Frame Wrapping',
  },
  {
    src: 'assets/photos/sofa-cushion-wrap.jpg',
    cat: 'furniture',
    label: 'Apartment Move',
    title: 'Center Table & Seating Wrapped Inside Residence',
  },
  {
    src: 'assets/photos/container-tata-door.jpg',
    cat: 'fleet',
    label: 'Safe Transit',
    title: 'Zero-Gap Loading Inside Closed Steel Carrier',
  },
  {
    src: 'assets/photos/cartons-outdoor-stack.jpg',
    cat: 'commercial',
    label: 'Bulk Cartons',
    title: 'High-Strength Double-Wall Moving Boxes',
  },
  {
    src: 'assets/photos/almirah-corrugated.jpg',
    cat: 'furniture',
    label: 'Wardrobe Shield',
    title: 'Full-Height Corrugated Armor for Almirahs',
  },
  {
    src: 'assets/photos/container-deep-stack.jpg',
    cat: 'fleet',
    label: 'Long Distance',
    title: 'Deep-Stack Intercity Cargo Arrangement',
  },
  {
    src: 'assets/photos/sofa-red-blue-wrap.jpg',
    cat: 'furniture',
    label: 'Upholstery Care',
    title: 'Dust & Moisture-Proof Stretch Film Sealing',
  },
];

const VIDEO_REELS = [
  {
    src: 'assets/videos/reel-01-packing.mp4',
    tag: '4-Layer Packing',
    title: 'Bubble & Corrugated Wrapping',
  },
  {
    src: 'assets/videos/reel-02-loading.mp4',
    tag: 'Truck Loading',
    title: 'Precision Container Stacking',
  },
  {
    src: 'assets/videos/reel-03-shifting.mp4',
    tag: 'Home Shifting',
    title: 'Complete Household Dispatch',
  },
  {
    src: 'assets/videos/reel-04-wrapping.mp4',
    tag: 'Appliance Shield',
    title: 'Fridge & Furniture Protection',
  },
  {
    src: 'assets/videos/reel-05-transit.mp4',
    tag: 'Carrier Fleet',
    title: 'Safe Transit Preparation',
  },
  {
    src: 'assets/videos/reel-06-care.mp4',
    tag: 'Careful Handling',
    title: 'Zero-Scratch Crew Workflow',
  },
  {
    src: 'assets/videos/reel-07-dispatch.mp4',
    tag: 'Kamothe Dispatch',
    title: 'Doorstep Pickup Operations',
  },
  {
    src: 'assets/videos/reel-08-furniture.mp4',
    tag: 'Sofa & Wood',
    title: 'Foam & Stretch Film Finish',
  },
  {
    src: 'assets/videos/reel-09-full-move.mp4',
    tag: 'Full Walkthrough',
    title: 'End-to-End Relocation Highlights',
  },
];

// Rate matrix (transparent estimated range in INR)
const ESTIMATE_RATES = {
  '1bhk': { local: [3800, 6500], intercity: [9500, 15500], panindia: [16500, 27000] },
  '2bhk': { local: [6200, 10500], intercity: [14500, 23500], panindia: [24000, 39000] },
  '3bhk': { local: [9500, 15500], intercity: [21000, 34000], panindia: [34000, 56000] },
  'office': { local: [8000, 18000], intercity: [18000, 38000], panindia: [30000, 65000] },
  'bike': { local: [1800, 3200], intercity: [3800, 6500], panindia: [5500, 9500] },
  'car': { local: [4500, 7500], intercity: [8500, 14000], panindia: [13500, 24000] },
};

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initQuoteEstimator();
  renderHomePreviews();
  renderGallery('all');
  initGalleryFilters();
  renderVideoReels();
  initLightbox();
  initContactForm();
  initFaqAccordion();
  enforceSilentVideos();
});

function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileDrawer() {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  if (!openBtn || !drawer) return;

  const setOpen = (state) => {
    drawer.classList.toggle('is-open', state);
    document.body.style.overflow = state ? 'hidden' : '';
  };

  openBtn.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setOpen(false);
  });
  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });
}

function formatINR(num) {
  return '₹' + num.toLocaleString('en-IN');
}

function initQuoteEstimator() {
  const moveTypeEl = document.getElementById('q-type');
  const distEl = document.getElementById('q-distance');
  const fromEl = document.getElementById('q-from');
  const toEl = document.getElementById('q-to');
  const phoneEl = document.getElementById('q-phone');
  const readoutEl = document.getElementById('q-estimate-readout');
  const waBtn = document.getElementById('q-whatsapp-btn');
  const mailBtn = document.getElementById('q-email-btn');
  if (!moveTypeEl || !distEl || !readoutEl) return;

  const updateEstimate = () => {
    const type = moveTypeEl.value;
    const dist = distEl.value;
    const [min, max] = ESTIMATE_RATES[type]?.[dist] || [4500, 9500];
    readoutEl.textContent = `${formatINR(min)} – ${formatINR(max)}`;
  };

  const buildMessage = () => {
    const typeLabel = moveTypeEl.options[moveTypeEl.selectedIndex].text;
    const distLabel = distEl.options[distEl.selectedIndex].text;
    const fromVal = fromEl?.value.trim() || 'Kamothe / Navi Mumbai';
    const toVal = toEl?.value.trim() || 'Destination TBD';
    const phoneVal = phoneEl?.value.trim() || 'Not provided';
    return (
      `Hello ${BUSINESS.name},\n` +
      `I would like a moving quote:\n` +
      `• Move Type: ${typeLabel}\n` +
      `• Route Type: ${distLabel}\n` +
      `• Pickup: ${fromVal}\n` +
      `• Drop: ${toVal}\n` +
      `• Contact Phone: ${phoneVal}\n` +
      `• Estimated Range Shown: ${readoutEl.textContent}`
    );
  };

  const params = new URLSearchParams(window.location.search);
  const preMove = params.get('move');
  if (preMove && ESTIMATE_RATES[preMove]) {
    moveTypeEl.value = preMove;
  }

  moveTypeEl.addEventListener('change', updateEstimate);
  distEl.addEventListener('change', updateEstimate);
  updateEstimate();

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const url = `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(buildMessage())}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  if (mailBtn) {
    mailBtn.addEventListener('click', () => {
      const subj = encodeURIComponent('Moving Quote Inquiry — Tatkal Cargo Packers & Movers');
      const body = encodeURIComponent(buildMessage());
      window.location.href = `mailto:${BUSINESS.email}?subject=${subj}&body=${body}`;
    });
  }

  // Service card quick-select buttons
  document.querySelectorAll('[data-select-move]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-select-move');
      if (val && ESTIMATE_RATES[val]) {
        moveTypeEl.value = val;
        updateEstimate();
      }
      document.getElementById('quote-dock')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

let activeGalleryList = [...GALLERY_ITEMS];

function renderGallery(filter) {
  const grid = document.getElementById('photo-gallery-grid');
  if (!grid) return;
  activeGalleryList = filter === 'all'
    ? [...GALLERY_ITEMS]
    : GALLERY_ITEMS.filter((item) => item.cat === filter);

  grid.innerHTML = activeGalleryList
    .map(
      (item, idx) => `
      <article class="photo-card ${item.wide && filter === 'all' ? 'is-wide' : ''}" data-photo-idx="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
        <img src="${item.src}" alt="${item.title} — ${BUSINESS.name}" loading="lazy" />
        <div class="photo-caption">
          <small>${item.label}</small>
          <strong>${item.title}</strong>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.photo-card').forEach((card) => {
    const open = () => openPhotoLightbox(Number(card.getAttribute('data-photo-idx')));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function initGalleryFilters() {
  const buttons = document.querySelectorAll('.filter-pill');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGallery(btn.getAttribute('data-filter') || 'all');
    });
  });
}

function renderVideoReels() {
  // Wire Hero live video card (when present on index.html) to open reel-01 in lightbox
  const heroVidCard = document.querySelector('.hero-video-card');
  if (heroVidCard) {
    heroVidCard.style.cursor = 'pointer';
    heroVidCard.addEventListener('click', () => openVideoLightbox(0));
  }

  const grid = document.getElementById('video-reels-grid');
  if (!grid) return;

  // Render all 9 audio-free reels in a balanced 3x3 cinema grid on gallery.html
  grid.innerHTML = VIDEO_REELS.map(
    (reel, idx) => `
    <article class="video-card" data-video-idx="${idx}" tabindex="0" role="button" aria-label="Expand silent video: ${reel.title}">
      <video src="${reel.src}" muted loop playsinline preload="metadata" disablepictureinpicture></video>
      <span class="muted-pill" title="Audio Disabled">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
        AUDIO OFF
      </span>
      <span class="video-play-chip" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
      </span>
      <div class="video-overlay-bar">
        <small>${reel.tag}</small>
        <h3>${reel.title}</h3>
      </div>
    </article>
  `
  ).join('');

  observeAndWireVideoGrid(grid);
}

function enforceSilentVideos() {
  document.querySelectorAll('video').forEach((vid) => {
    vid.muted = true;
    vid.defaultMuted = true;
    vid.volume = 0;
    vid.addEventListener('volumechange', () => {
      if (!vid.muted || vid.volume !== 0) {
        vid.muted = true;
        vid.volume = 0;
      }
    });
  });
}

let lbMode = 'photo';
let lbIndex = 0;

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (!modal) return;

  const close = () => {
    modal.classList.remove('is-open');
    const vid = modal.querySelector('video');
    if (vid) vid.pause();
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  prevBtn?.addEventListener('click', () => stepLightbox(-1));
  nextBtn?.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

function openPhotoLightbox(idx) {
  lbMode = 'photo';
  lbIndex = idx;
  renderLightboxContent();
}

function openVideoLightbox(idx) {
  lbMode = 'video';
  lbIndex = idx;
  renderLightboxContent();
}

function stepLightbox(delta) {
  const list = lbMode === 'photo' ? activeGalleryList : VIDEO_REELS;
  lbIndex = (lbIndex + delta + list.length) % list.length;
  renderLightboxContent();
}

function renderLightboxContent() {
  const modal = document.getElementById('lightbox-modal');
  const stage = document.getElementById('lightbox-stage');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !stage || !cap) return;

  if (lbMode === 'photo') {
    const item = activeGalleryList[lbIndex];
    stage.innerHTML = `<img class="lightbox-media" src="${item.src}" alt="${item.title}" />`;
    cap.textContent = `${item.label} — ${item.title}`;
  } else {
    const reel = VIDEO_REELS[lbIndex];
    stage.innerHTML = `<video class="lightbox-media" src="${reel.src}" muted autoplay loop playsinline></video>`;
    const vid = stage.querySelector('video');
    if (vid) {
      vid.muted = true;
      vid.volume = 0;
      vid.addEventListener('volumechange', () => {
        vid.muted = true;
        vid.volume = 0;
      });
    }
    cap.textContent = `${reel.tag} — ${reel.title} (Audio Muted)`;
  }

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function initContactForm() {
  const form = document.getElementById('direct-contact-form');
  const toast = document.getElementById('contact-form-toast');
  if (!form || !toast) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name')?.value.trim() || 'Customer';
    const phone = document.getElementById('c-phone')?.value.trim() || '';
    const pickup = document.getElementById('c-pickup')?.value.trim() || '';
    const drop = document.getElementById('c-drop')?.value.trim() || '';
    const notes = document.getElementById('c-notes')?.value.trim() || '';

    const msg =
      `Namaste ${BUSINESS.proprietor},\n` +
      `New Shifting Inquiry from ${name} (${phone}):\n` +
      `From: ${pickup}\nTo: ${drop}\nDetails: ${notes}`;

    toast.textContent = `Thank you, ${name}! Redirecting your inquiry to ${BUSINESS.name} on WhatsApp...`;
    toast.classList.add('is-visible');

    const waUrl = `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank', 'noopener');
    form.reset();
  });
}

function renderHomePreviews() {
  const photoPreview = document.getElementById('home-photo-preview');
  if (photoPreview) {
    const picks = GALLERY_ITEMS.slice(0, 6);
    activeGalleryList = picks;
    photoPreview.innerHTML = picks
      .map(
        (item, idx) => `
        <article class="photo-card ${item.wide ? 'is-wide' : ''}" data-photo-idx="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
          <img src="${item.src}" alt="${item.title} — ${BUSINESS.name}" loading="lazy" />
          <div class="photo-caption">
            <small>${item.label}</small>
            <strong>${item.title}</strong>
          </div>
        </article>
      `
      )
      .join('');

    photoPreview.querySelectorAll('.photo-card').forEach((card) => {
      const open = () => {
        activeGalleryList = picks;
        openPhotoLightbox(Number(card.getAttribute('data-photo-idx')));
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  const videoPreview = document.getElementById('home-video-preview');
  if (videoPreview) {
    const reelPicks = VIDEO_REELS.slice(1, 5);
    videoPreview.innerHTML = reelPicks
      .map(
        (reel, offsetIdx) => `
        <article class="video-card" data-video-idx="${offsetIdx + 1}" tabindex="0" role="button" aria-label="Expand silent video: ${reel.title}">
          <video src="${reel.src}" muted loop playsinline preload="metadata" disablepictureinpicture></video>
          <span class="muted-pill" title="Audio Disabled">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
            AUDIO OFF
          </span>
          <span class="video-play-chip" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
          </span>
          <div class="video-overlay-bar">
            <small>${reel.tag}</small>
            <h3>${reel.title}</h3>
          </div>
        </article>
      `
      )
      .join('');

    observeAndWireVideoGrid(videoPreview);
  }
}

function observeAndWireVideoGrid(container) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target.querySelector('video');
          if (!vid) return;
          vid.muted = true;
          vid.volume = 0;
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.35 }
    );
    container.querySelectorAll('.video-card').forEach((card) => io.observe(card));
  }

  container.querySelectorAll('.video-card').forEach((card) => {
    const open = () => openVideoLightbox(Number(card.getAttribute('data-video-idx')));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    btn?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((other) => other.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });
}
