/* ==========================================================================
   Tatkal Cargo Packers & Movers — Interactive Logic, All 72 Real Photos & 9 Audio-Off Videos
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
  { src: 'assets/photos/work-60.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Corporate Office Relocating Uniform Cartons', wide: true },
  { src: 'assets/photos/work-63.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Multi-Layer Stretch-Wrapped Appliances in Carrier' },
  { src: 'assets/photos/work-15.jpg', cat: 'crates', label: 'Wooden Crating', title: 'Heavy-Duty Custom Timber Crate Next to Truck' },
  { src: 'assets/photos/work-04.jpg', cat: 'vehicles', label: 'Bike & Car Shifting', title: 'Full Foam & Bubble Cushion Wrap for Scooty' },
  { src: 'assets/photos/work-02.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Living Room Sofa & Cabinet Corrugated Shield', wide: true },
  { src: 'assets/photos/work-34.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Closed Steel Container Loaded with Timber Crates' },
  { src: 'assets/photos/work-30.jpg', cat: 'vehicles', label: 'Bike & Car Shifting', title: 'Enclosed Double-Deck Car Carrier Transport' },
  { src: 'assets/photos/work-23.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Trained Crew Handling Red-Wrapped Appliance' },
  { src: 'assets/photos/work-16.jpg', cat: 'crates', label: 'Wooden Crating', title: 'Custom Carpentry Timber Frame for Fragile Cargo', wide: true },
  { src: 'assets/photos/work-07.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Glass & Wood Dining Table Multi-Layer Wrap' },
  { src: 'assets/photos/work-12.jpg', cat: 'vehicles', label: 'Bike & Car Shifting', title: 'Cardboard & Stretch Sealed Scooty Ready to Load' },
  { src: 'assets/photos/work-41.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Crew Hands Wrapping Fragile LED Display' },
  { src: 'assets/photos/work-01.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Tall Wrapped Wardrobe & Cushion Cartons' },
  { src: 'assets/photos/work-03.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Palletized Heavy Commercial Cartons' },
  { src: 'assets/photos/work-05.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Godrej & Appliance Cartons Stacked Securely' },
  { src: 'assets/photos/work-06.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Carved Wooden Headboard Foam Protection' },
  { src: 'assets/photos/work-08.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Full-Height Corrugated Almirah Shield' },
  { src: 'assets/photos/work-09.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Labeled Heavy Appliance Boxes & Wardrobes' },
  { src: 'assets/photos/work-10.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Uniformly Sealed Moving Carton Stack' },
  { src: 'assets/photos/work-11.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Cushioned Television & Display Panel Wrap', wide: true },
  { src: 'assets/photos/work-13.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Complete Household Packed Inventory' },
  { src: 'assets/photos/work-14.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Numbered & Taped Heavy Household Cartons' },
  { src: 'assets/photos/work-17.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Tightly Braced Container Interior Loading' },
  { src: 'assets/photos/work-18.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Tall Wrapped Furniture Staged for Pickup' },
  { src: 'assets/photos/work-19.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Corrugated & Stretch-Sealed Refrigerator' },
  { src: 'assets/photos/work-20.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Packed Household Appliances Ready to Load', wide: true },
  { src: 'assets/photos/work-21.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Multi-Item Furniture Wrapping On-Site' },
  { src: 'assets/photos/work-22.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Bubble-Cushioned Home Goods & Utensils' },
  { src: 'assets/photos/work-24.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Open Carrier Loaded with Mattress & Wrapped Units' },
  { src: 'assets/photos/work-26.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Packed Suitcases, Mirror & Bedroom Bags' },
  { src: 'assets/photos/work-27.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Moisture-Proof Red Stretch Appliance Wrap' },
  { src: 'assets/photos/work-28.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Doorstep Staged Boxes & Household Cargo' },
  { src: 'assets/photos/work-29.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Blue Stretch-Wrapped Tall Cabinets & Appliances' },
  { src: 'assets/photos/work-31.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Oversized Glass Frame Corrugated Shield' },
  { src: 'assets/photos/work-32.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Stacked & Sealed Intercity Carton Lot' },
  { src: 'assets/photos/work-33.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Full-Height Container Loaded for Long Distance' },
  { src: 'assets/photos/work-35.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Tarpaulin-Sealed Covered Carrier Dispatch' },
  { src: 'assets/photos/work-36.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Weather-Sealed Container Truck Tailgate Loading' },
  { src: 'assets/photos/work-37.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Double-Door Fridge & Glass Cabinet Wrap' },
  { src: 'assets/photos/work-38.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Corrugated Corner Guard & Stretch Wrap' },
  { src: 'assets/photos/work-39.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Carved Bed Frame Protective Packaging' },
  { src: 'assets/photos/work-40.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Vertical Glass & Marble Panel Protection' },
  { src: 'assets/photos/work-42.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Twin Tall Wardrobes Sealed in Corrugated Wrap' },
  { src: 'assets/photos/work-43.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Interior Flat Furniture Protection Before Move' },
  { src: 'assets/photos/work-44.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Foam & Bubble Cushioning on Wood Cabinetry' },
  { src: 'assets/photos/work-45.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'On-Site Wrapping by Trained Packing Specialists' },
  { src: 'assets/photos/work-46.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Luxury Sofa Set Wrapped Inside Residence' },
  { src: 'assets/photos/work-47.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Center Table & Seating Corrugated Cushioning' },
  { src: 'assets/photos/work-48.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Full-Length Wardrobe Multi-Layer Wrap' },
  { src: 'assets/photos/work-49.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Glass Top Table Corner & Edge Armor' },
  { src: 'assets/photos/work-50.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Apartment Living Room Completely Wrapped' },
  { src: 'assets/photos/work-51.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Dining & Side Table Moisture-Proof Sealing' },
  { src: 'assets/photos/work-52.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Full Room Staged with Wrapped Cartons', wide: true },
  { src: 'assets/photos/work-53.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Room-Labeled Stacked Corrugated Cartons' },
  { src: 'assets/photos/work-54.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Skilled Handler Sealing Tall Appliance' },
  { src: 'assets/photos/work-55.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Heavy-Duty Bubble Roll & Box Staging' },
  { src: 'assets/photos/work-56.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Twin Cushioned Sofa Units Ready for Carrier' },
  { src: 'assets/photos/work-57.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Supervisor Inside Packed Closed Container', wide: true },
  { src: 'assets/photos/work-58.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Mandir & Delicate Carved Unit Wrapping' },
  { src: 'assets/photos/work-59.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Steel Drums & Bulk Commercial Cargo Loading' },
  { src: 'assets/photos/work-61.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Yellow-Maroon Closed Container Alignment' },
  { src: 'assets/photos/work-62.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Container Loaded with Bicycle & Wrapped Units' },
  { src: 'assets/photos/work-64.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Blue Cushion-Wrapped Appliance Ready to Ship' },
  { src: 'assets/photos/work-65.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Red Stretch-Sealed Furniture Inside Hallway' },
  { src: 'assets/photos/work-66.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Red & Blue Upholstery Moisture-Proof Wrap' },
  { src: 'assets/photos/work-67.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Tightly Stacked Cartons Inside Open Carrier' },
  { src: 'assets/photos/work-69.jpg', cat: 'commercial', label: 'Office & Commercial', title: 'Multi-Box Apartment & Office Packing Lot' },
  { src: 'assets/photos/work-70.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Steel Containers & Sealed Household Cartons' },
  { src: 'assets/photos/work-71.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Godrej & Refrigerator Corrugated Shield' },
  { src: 'assets/photos/work-72.jpg', cat: 'fleet', label: 'Container Fleet', title: 'Deep-Stack Intercity Closed Container Interior' },
  { src: 'assets/photos/work-73.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Staged Household Boxes at Pickup Gate', wide: true },
  { src: 'assets/photos/work-74.jpg', cat: 'furniture', label: 'Home & Furniture', title: 'Sealed Cartons, Mattresses & Kitchen Gear' },
];

const VIDEO_REELS = [
  { src: 'assets/videos/reel-01-packing.mp4', tag: '4-Layer Packing', title: 'Bubble & Corrugated Wrapping' },
  { src: 'assets/videos/reel-02-loading.mp4', tag: 'Truck Loading', title: 'Precision Container Stacking' },
  { src: 'assets/videos/reel-03-shifting.mp4', tag: 'Home Shifting', title: 'Complete Household Dispatch' },
  { src: 'assets/videos/reel-04-wrapping.mp4', tag: 'Appliance Shield', title: 'Fridge & Furniture Protection' },
  { src: 'assets/videos/reel-05-transit.mp4', tag: 'Carrier Fleet', title: 'Safe Transit Preparation' },
  { src: 'assets/videos/reel-06-care.mp4', tag: 'Careful Handling', title: 'Zero-Scratch Crew Workflow' },
  { src: 'assets/videos/reel-07-dispatch.mp4', tag: 'Kamothe Dispatch', title: 'Doorstep Pickup Operations' },
  { src: 'assets/videos/reel-08-furniture.mp4', tag: 'Sofa & Wood', title: 'Foam & Stretch Film Finish' },
  { src: 'assets/videos/reel-09-full-move.mp4', tag: 'Full Walkthrough', title: 'End-to-End Relocation Highlights' },
];

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initQuoteForms();
  renderHomePreviews();
  renderGallery('all');
  initGalleryFilters();
  renderVideoReels();
  initLightbox();
  initFaqAccordion();
  enforceSilentVideos();
});

function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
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
  closeBtn?.addEventListener('click', () => setOpen(false));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setOpen(false);
  });
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

function initQuoteForms() {
  // Handle Hero Request Quote Form and Contact/Services Quote Forms cleanly (zero budget numbers)
  document.querySelectorAll('.tatkal-quote-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]')?.value.trim() || 'Customer';
      const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
      const from = form.querySelector('[name="from"]')?.value.trim() || 'Kamothe / Navi Mumbai';
      const to = form.querySelector('[name="to"]')?.value.trim() || 'Destination TBD';
      const service = form.querySelector('[name="service"]')?.value || 'Home Shifting';
      const date = form.querySelector('[name="date"]')?.value || 'Flexible Date';
      const notes = form.querySelector('[name="notes"]')?.value.trim() || '';

      const msg =
        `Namaste ${BUSINESS.proprietor},\n` +
        `Free Quotation Request for ${BUSINESS.name}:\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Moving From: ${from}\n` +
        `• Moving To: ${to}\n` +
        `• Service: ${service}\n` +
        `• Preferred Date: ${date}` +
        (notes ? `\n• Notes: ${notes}` : '');

      const toast = form.querySelector('.quote-submit-msg, .form-toast');
      if (toast) {
        toast.textContent = `Thank you, ${name}! Opening WhatsApp to send your free quotation request to Mr. Kapoor Chandra Sahu.`;
        toast.classList.add('is-visible');
      }

      const waUrl = `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener');
      form.reset();
    });
  });

  // Pre-select service dropdown when clicking a service button on services.html
  document.querySelectorAll('[data-prefill-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-prefill-service');
      const sel = document.querySelector('.tatkal-quote-form select[name="service"]');
      if (sel && val) sel.value = val;
      document.getElementById('quote-form-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

let activeGalleryList = [...GALLERY_ITEMS];

function renderHomePreviews() {
  const photoPreview = document.getElementById('home-photo-preview');
  if (photoPreview) {
    // 10 diverse featured real photos spanning all categories
    const picks = GALLERY_ITEMS.slice(0, 10);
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
    const reelPicks = VIDEO_REELS.slice(0, 4);
    videoPreview.innerHTML = reelPicks
      .map(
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
      )
      .join('');
    observeAndWireVideoGrid(videoPreview);
  }
}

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
  const grid = document.getElementById('video-reels-grid');
  if (!grid) return;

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
