/* ==========================================================================
   Tatkal Cargo Packers & Movers — Interactive Logic, All 72 Real Photos & 9 Audio-Off Videos
   ========================================================================== */

const BUSINESS = {
  name: 'Tatkal Cargo Packers & Movers',
  proprietor: 'Mr. Kapoor Chandra Sahu',
  phoneDisplay: '+91 99303 62425',
  phoneRaw: '919930362425',
  email: 'tatkalcargopakersmovers@gmail.com',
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
  initFloatingActionsAndPopup();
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

function initQuoteForms(root = document) {
  // Handle Hero, Contact/Services, and Floating Popup Request Quote Forms (zero budget numbers)
  root.querySelectorAll('.tatkal-quote-form').forEach((form) => {
    if (form.dataset.boundQuote === '1') return;
    form.dataset.boundQuote = '1';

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

      document.dispatchEvent(new CustomEvent('tatkal:quoteSubmitted', { detail: { form } }));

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

function initFloatingActionsAndPopup() {
  const POPUP_FIRST_DELAY_MS = 30000;
  const POPUP_REOPEN_DELAY_MS = 60000;
  const POPUP_NEXT_AT_KEY = 'tatkal_quote_popup_next_at';
  const POPUP_SUBMITTED_KEY = 'tatkal_quote_popup_submitted';

  const getSessionValue = (key) => {
    try {
      return window.sessionStorage.getItem(key);
    } catch (_) {
      return null;
    }
  };
  const setSessionValue = (key, value) => {
    try {
      window.sessionStorage.setItem(key, String(value));
    } catch (_) {}
  };
  const removeSessionValue = (key) => {
    try {
      window.sessionStorage.removeItem(key);
    } catch (_) {}
  };

  const whatsappUrl = `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(
    `Hello ${BUSINESS.name}, I need a shifting quote.`
  )}`;

  // Avoid duplicate injection if re-initialized
  if (!document.getElementById('floating-actions')) {
    const floatWrap = document.createElement('div');
    floatWrap.id = 'floating-actions';
    floatWrap.className = 'floating-actions';
    floatWrap.setAttribute('aria-label', 'Quick contact floating buttons');
    floatWrap.innerHTML = `
      <button type="button" id="floating-quote-btn" class="float-btn float-quote" aria-label="Request a Free Quote" title="Request a Free Quote">
        <span class="float-tooltip">Get Free Quote</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="8" y1="13" x2="16" y2="13"/>
          <line x1="8" y1="17" x2="13" y2="17"/>
        </svg>
      </button>
      <a href="tel:+${BUSINESS.phoneRaw}" class="float-btn float-call" aria-label="Call ${BUSINESS.phoneDisplay}" title="Call ${BUSINESS.phoneDisplay}">
        <span class="float-tooltip">Call ${BUSINESS.phoneDisplay}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      </a>
      <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="float-btn float-whatsapp" aria-label="Chat on WhatsApp" title="WhatsApp ${BUSINESS.phoneDisplay}">
        <span class="float-tooltip">WhatsApp Chat</span>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.16 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42zM12.07 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.89 9.89 0 0 1-1.52-5.27c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.96 9.88zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/>
        </svg>
      </a>
    `;
    document.body.appendChild(floatWrap);
  }

  let popupModal = document.getElementById('tatkal-popup-modal');
  if (!popupModal) {
    popupModal = document.createElement('div');
    popupModal.id = 'tatkal-popup-modal';
    popupModal.className = 'quote-popup-backdrop';
    popupModal.setAttribute('role', 'dialog');
    popupModal.setAttribute('aria-modal', 'true');
    popupModal.setAttribute('aria-labelledby', 'popup-quote-title');
    popupModal.setAttribute('aria-hidden', 'true');
    popupModal.innerHTML = `
      <div class="quote-popup-dialog">
        <button type="button" id="popup-close-btn" class="popup-close-btn" aria-label="Close quote form">&times;</button>
        <span class="popup-badge">Instant Moving Estimate</span>
        <div class="quote-card-header">
          <div class="quote-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13" rx="2"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
          <div>
            <h2 id="popup-quote-title">Request a Free Quote</h2>
            <p>Tell us your shifting requirements</p>
          </div>
        </div>

        <form id="tatkal-popup-form" class="tatkal-quote-form quote-form-fields">
          <div class="icon-input">
            <span class="field-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
            <input type="text" name="name" required placeholder="Full Name" aria-label="Full Name" />
          </div>

          <div class="icon-input">
            <span class="field-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
            <input type="tel" name="phone" required placeholder="Mobile Number" aria-label="Mobile Number" />
          </div>

          <div class="popup-row-2">
            <div class="icon-input">
              <span class="field-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
              <input type="text" name="from" required placeholder="Moving From" aria-label="Moving From" />
            </div>

            <div class="icon-input">
              <span class="field-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
              <input type="text" name="to" required placeholder="Moving To" aria-label="Moving To" />
            </div>
          </div>

          <div class="icon-input">
            <span class="field-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></span>
            <select name="service" aria-label="Select Moving Service">
              <option value="Home Shifting">Home Shifting</option>
              <option value="Office Relocation">Office Relocation</option>
              <option value="Car Transport">Car Transport</option>
              <option value="Bike Transport">Bike / Scooty Transport</option>
              <option value="Packing & Unpacking">Packing &amp; Unpacking</option>
              <option value="Cargo & Wooden Crating">Cargo &amp; Wooden Crating</option>
              <option value="Warehouse & Storage">Warehouse &amp; Storage</option>
            </select>
          </div>

          <div class="icon-input">
            <span class="field-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
            <input type="date" name="date" aria-label="Preferred Shifting Date" />
          </div>

          <div class="quote-submit-msg"></div>

          <button type="submit" class="btn btn-primary" style="width:100%; margin-top:0.15rem;">
            Request Quotation →
          </button>
        </form>

        <div class="popup-quick-footer">
          <span>Prefer direct contact?</span>
          <span class="popup-quick-links">
            <a class="popup-call-link" href="tel:+${BUSINESS.phoneRaw}">Call ${BUSINESS.phoneDisplay}</a>
            <span>•</span>
            <a class="popup-wa-link" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </span>
        </div>
      </div>
    `;
    document.body.appendChild(popupModal);
  }

  let popupTimerId = null;

  const clearPopupTimer = () => {
    if (popupTimerId !== null) {
      clearTimeout(popupTimerId);
      popupTimerId = null;
    }
  };

  const hasOtherOverlayOpen = () =>
    Boolean(
      document.getElementById('lightbox-modal')?.classList.contains('is-open') ||
        document.getElementById('mobile-drawer')?.classList.contains('is-open')
    );

  const openPopup = () => {
    clearPopupTimer();
    if (popupModal.classList.contains('is-open')) return;
    if (hasOtherOverlayOpen()) {
      popupTimerId = setTimeout(openPopup, 2000);
      return;
    }
    popupModal.classList.add('is-open');
    popupModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const nameInput = popupModal.querySelector('input[name="name"]');
    if (nameInput) setTimeout(() => nameInput.focus(), 120);
  };

  const schedulePopupAfter = (delayMs) => {
    clearPopupTimer();
    if (getSessionValue(POPUP_SUBMITTED_KEY) === '1') return;
    const nextAt = Date.now() + delayMs;
    setSessionValue(POPUP_NEXT_AT_KEY, nextAt);
    popupTimerId = setTimeout(openPopup, delayMs);
  };

  const closePopup = (skipReschedule = false) => {
    if (!popupModal.classList.contains('is-open')) return;
    popupModal.classList.remove('is-open');
    popupModal.setAttribute('aria-hidden', 'true');
    if (!hasOtherOverlayOpen()) {
      document.body.style.overflow = '';
    }
    if (!skipReschedule && getSessionValue(POPUP_SUBMITTED_KEY) !== '1') {
      schedulePopupAfter(POPUP_REOPEN_DELAY_MS);
    }
  };

  document.getElementById('floating-quote-btn')?.addEventListener('click', openPopup);
  document.getElementById('popup-close-btn')?.addEventListener('click', () => closePopup(false));

  popupModal.addEventListener('click', (e) => {
    if (e.target === popupModal) closePopup(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popupModal.classList.contains('is-open')) {
      closePopup(false);
    }
  });

  document.addEventListener('tatkal:quoteSubmitted', () => {
    setSessionValue(POPUP_SUBMITTED_KEY, '1');
    removeSessionValue(POPUP_NEXT_AT_KEY);
    clearPopupTimer();
    if (popupModal.classList.contains('is-open')) {
      setTimeout(() => closePopup(true), 2200);
    }
  });

  // First visit: open automatically after 30s; if previously closed in session, resume 60s countdown
  if (getSessionValue(POPUP_SUBMITTED_KEY) !== '1') {
    const storedNextAt = Number(getSessionValue(POPUP_NEXT_AT_KEY) || 0);
    if (storedNextAt > 0) {
      const remaining = Math.max(0, storedNextAt - Date.now());
      clearPopupTimer();
      popupTimerId = setTimeout(openPopup, remaining);
    } else {
      schedulePopupAfter(POPUP_FIRST_DELAY_MS);
    }
  }
}
