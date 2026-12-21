/* ==========================================================================
   Meta Minds Elementary School — Dynamic Content & Easy Customization
   Auto-loads data/site-settings.json, data/events.json, and data/gallery.json
   so the 2 authorized staff admins can update the entire website without code!
   ========================================================================== */
(function () {
  'use strict';

  var DEFAULT_SETTINGS = {
    schoolName: 'Meta Minds',
    fullName: 'Meta Minds Elementary School',
    tagline: 'Happy Learning for LKG to 5th Class',
    admissionsBadge: 'Admissions 2026–27',
    announcement: 'Now welcoming smiling learners from LKG to 5th Class!',
    phone1: '662255623',
    phone2: '',
    email: 'gdlllkkfg@123.com',
    addressLine1: 'Meta Minds Elementary School, Tirupati',
    addressLine2: 'Andhra Pradesh (Map Pin: 13.629155, 79.436457)',
    mapQuery: '13.629155,79.436457',
    mapShareUrl: 'https://maps.app.goo.gl/Lkk6EudwnwsVwGbN8?g_st=ac',
    mapZoom: 16,
    lkgTimings: '9:00 AM – 12:30 PM',
    primaryTimings: '8:45 AM – 3:00 PM',
    officeTimings: 'Mon–Sat, 8:30 AM – 4:00 PM'
  };

  var DEFAULT_EVENTS = [
    {
      id: 'evt-art-fair',
      title: 'Little Artists Rainbow Painting & Origami Fair',
      date: '2026-12-28',
      time: '10:00 AM – 12:30 PM',
      location: 'Meta Minds Sunny Courtyard',
      category: 'Art & Craft',
      summary: 'Our young creators from LKG to 5th Class showcase watercolor paintings, paper boats, and joyful handmade crafts for parents.',
      body: 'Every child at Meta Minds Elementary will display two favorite artworks created during our winter art mornings. Families are invited to stroll the sunny courtyard and join a quick parent-child origami corner!',
      coverImage: 'assets/img/school/class-2.jpg'
    },
    {
      id: 'evt-sprout-day',
      title: 'Sprout-a-Seed Morning With LKG to 5th Families',
      date: '2027-01-10',
      time: '9:00 AM – 11:30 AM',
      location: 'Meta Minds School Garden',
      category: 'Science & Nature',
      summary: 'Parents and children team up to paint clay pots, plant marigold seeds, and learn how sunshine and water help little sprouts grow.',
      body: 'Our 4th and 5th Class students act as Garden Buddies, helping our little LKG and UKG learners scoop soil and count seeds. Each child takes home a painted pot to care for!',
      coverImage: 'assets/img/school/why-choose.jpg'
    },
    {
      id: 'evt-reading-week',
      title: 'Storybook Dress-Up & Young Speakers Celebration',
      date: '2027-01-24',
      time: '9:30 AM – 12:00 PM',
      location: 'Meta Minds Reading Corner & Stage',
      category: 'Reading Week',
      summary: 'Students dress as their favorite storybook character and share short poems, rhymes, and cheerful mini-speeches on stage.',
      body: 'Storybook Dress-Up Day helps even shy beginners build smiling stage confidence! Pre-primary students enjoy group action rhymes while Classes 1 to 5 present short stories and poems.',
      coverImage: 'assets/img/school/class-5.jpg'
    }
  ];

  var DEFAULT_GALLERY = [
    { id: 'pho-campus', title: 'Our Sunny School Campus', album: 'Campus', date: '2026-12-01', caption: 'Safe gated entrance, green lawn, and colorful playground at Meta Minds.', imageUrl: 'assets/img/school/campus-tour.jpg' },
    { id: 'pho-lkg-ukg', title: 'LKG & UKG Play Corner', album: 'Classrooms', date: '2026-12-03', caption: 'Storybooks, giant wooden blocks, and joyful early-years learning.', imageUrl: 'assets/img/school/class-lkg-ukg.jpg' },
    { id: 'pho-classroom', title: 'Warm Interactive Classroom', album: 'Classrooms', date: '2026-12-05', caption: 'Small 18–20 student rooms where every child gets personal attention.', imageUrl: 'assets/img/school/about-classroom.jpg' },
    { id: 'pho-art', title: 'Rainbow Painting & Origami', album: 'Art & Craft', date: '2026-12-08', caption: 'Creativity shines in our weekly painting and craft periods.', imageUrl: 'assets/img/school/class-2.jpg' },
    { id: 'pho-science', title: 'Hands-On Science Discovery', album: 'Events', date: '2026-12-12', caption: 'Seedlings, globes, magnifying glasses, and big curious questions.', imageUrl: 'assets/img/school/class-3.jpg' },
    { id: 'pho-garden', title: 'Outdoor Garden Learning', album: 'Sports & Play', date: '2026-12-15', caption: 'Watering sprouts, sketching flowers, and reading under shady trees.', imageUrl: 'assets/img/school/why-choose.jpg' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeImgUrl(url) {
    var v = String(url || '').trim();
    if (v.startsWith('/uploads/') || v.startsWith('/assets/')) {
      v = v.replace(/^\/+/, '');
    }
    if (v.startsWith('http://') || v.startsWith('https://') || v.startsWith('assets/') || v.startsWith('uploads/')) {
      return v.indexOf('..') === -1 ? v : 'assets/img/school/campus-tour.jpg';
    }
    return 'assets/img/school/campus-tour.jpg';
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    var d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function applySettings(cfg) {
    var s = Object.assign({}, DEFAULT_SETTINGS, cfg || {});
    var encoded = encodeURIComponent(s.mapQuery || DEFAULT_SETTINGS.mapQuery);
    var embedUrl = 'https://maps.google.com/maps?q=' + encoded + '&t=&z=' + (s.mapZoom || 16) + '&ie=UTF8&iwloc=&output=embed';
    var openUrl = s.mapShareUrl && s.mapShareUrl.indexOf('http') === 0
      ? s.mapShareUrl
      : 'https://www.google.com/maps/search/?api=1&query=' + encoded;
    var directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encoded;

    document.querySelectorAll('[data-school-map-iframe]').forEach(function (el) {
      if (el.getAttribute('src') !== embedUrl) el.setAttribute('src', embedUrl);
    });
    document.querySelectorAll('[data-school-map-open]').forEach(function (el) {
      el.setAttribute('href', openUrl);
    });
    document.querySelectorAll('[data-school-map-directions]').forEach(function (el) {
      el.setAttribute('href', directionsUrl);
    });

    document.querySelectorAll('[data-setting]').forEach(function (el) {
      var key = el.getAttribute('data-setting');
      if (s[key] != null && s[key] !== '') {
        el.textContent = s[key];
      }
    });
    document.querySelectorAll('[data-setting-tel]').forEach(function (el) {
      if (s.phone1) {
        el.setAttribute('href', 'tel:' + s.phone1.replace(/\s+/g, ''));
        el.textContent = s.phone1;
      }
    });
    document.querySelectorAll('[data-setting-email]').forEach(function (el) {
      if (s.email) {
        el.setAttribute('href', 'mailto:' + s.email);
        el.textContent = s.email;
      }
    });
  }

  function eventCardHtml(ev) {
    var href = 'blog_single.html?id=' + encodeURIComponent(ev.id);
    return (
      '<div class="col-lg-4 col-md-6 col-12" data-event-cat="' + esc(ev.category || 'School Event') + '">' +
        '<div class="single_blog">' +
          '<a href="' + href + '"><img src="' + esc(safeImgUrl(ev.coverImage)) + '" class="img-fluid" alt="' + esc(ev.title) + '"></a>' +
          '<div class="content_box">' +
            '<span class="event-date-pill"><i class="fa-regular fa-calendar me-1"></i>' + esc(formatDate(ev.date)) + '</span> ' +
            '<span class="ms-1">' + esc(ev.category || 'Event') + '</span>' +
            '<h2 style="margin-top:8px;"><a href="' + href + '">' + esc(ev.title) + '</a></h2>' +
            (ev.summary ? '<p style="font-size:14.5px;margin-bottom:14px;">' + esc(ev.summary) + '</p>' : '') +
            '<a class="btn_one" href="' + href + '">Read Event <i class="fa-solid fa-arrow-right"></i></a>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderEvents(events) {
    var list = Array.isArray(events) && events.length ? events : DEFAULT_EVENTS;

    var homeGrid = document.getElementById('homeEventsGrid');
    if (homeGrid) {
      homeGrid.innerHTML = list.slice(0, 3).map(eventCardHtml).join('');
    }

    var pageGrid = document.getElementById('eventsPageGrid');
    if (pageGrid) {
      pageGrid.innerHTML = list.map(eventCardHtml).join('');
      var filterBar = document.getElementById('eventFilterBar');
      if (filterBar) {
        var cats = ['All'];
        list.forEach(function (e) {
          var c = e.category || 'School Event';
          if (cats.indexOf(c) === -1) cats.push(c);
        });
        filterBar.innerHTML = cats.map(function (c, i) {
          return '<button type="button" class="grade-filter-btn' + (i === 0 ? ' active' : '') + '" data-ev-filter="' + esc(c) + '">' + esc(c === 'All' ? 'All Events (' + list.length + ')' : c) + '</button>';
        }).join('');
        filterBar.querySelectorAll('button').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var selected = btn.getAttribute('data-ev-filter');
            filterBar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            pageGrid.querySelectorAll('[data-event-cat]').forEach(function (card) {
              card.style.display = (selected === 'All' || card.getAttribute('data-event-cat') === selected) ? '' : 'none';
            });
          });
        });
      }
    }

    var detailWrap = document.getElementById('eventDetailWrap');
    if (detailWrap) {
      var params = new URLSearchParams(window.location.search);
      var id = params.get('id');
      var ev = list.find(function (e) { return e.id === id; }) || list[0];
      var paragraphs = String(ev.body || ev.summary || '').split(/\n+/).filter(Boolean).map(function (p) {
        return '<p class="mb-3">' + esc(p) + '</p>';
      }).join('');
      detailWrap.innerHTML =
        '<div class="arti_single">' +
          '<div class="arti_img_two"><img src="' + esc(safeImgUrl(ev.coverImage)) + '" class="img-fluid" style="border-radius:24px;max-height:460px;object-fit:cover;width:100%;" alt="' + esc(ev.title) + '"></div>' +
          '<div class="arti_content">' +
            '<div class="d-flex flex-wrap gap-2 mb-3">' +
              '<span class="section-badge mint mb-0"><i class="fa-solid fa-tag"></i> ' + esc(ev.category || 'School Event') + '</span>' +
              '<span class="section-badge sky mb-0"><i class="fa-regular fa-calendar"></i> ' + esc(formatDate(ev.date)) + '</span>' +
              (ev.time ? '<span class="section-badge mb-0"><i class="fa-regular fa-clock"></i> ' + esc(ev.time) + '</span>' : '') +
            '</div>' +
            '<h2 style="margin-bottom:10px;font-size:32px;">' + esc(ev.title) + '</h2>' +
            (ev.location ? '<p style="font-weight:700;color:#2563EB;margin-bottom:18px;"><i class="fa-solid fa-location-dot me-1"></i> ' + esc(ev.location) + '</p>' : '') +
            paragraphs +
          '</div>' +
        '</div>' +
        '<div class="mt-4 d-flex flex-wrap gap-2">' +
          '<a href="blog.html" class="btn_outline"><i class="fa-solid fa-arrow-left"></i> Back to All Events</a>' +
          '<a href="gallery.html" class="btn_sun"><i class="fa-solid fa-images"></i> View School Photos</a>' +
          '<a href="contact.html" class="btn_one">Book a Campus Visit</a>' +
        '</div>';

      var sidebarList = document.getElementById('upcomingEventsList');
      if (sidebarList) {
        sidebarList.innerHTML = list.slice(0, 5).map(function (item) {
          return '<li class="mb-3"><a href="blog_single.html?id=' + encodeURIComponent(item.id) + '" style="color:#1E2D5B;font-weight:700;"><i class="fa-solid fa-star text-warning me-2"></i>' + esc(item.title) + '</a><br><small style="color:#64748b;margin-left:24px;">' + esc(formatDate(item.date)) + '</small></li>';
        }).join('');
      }
    }
  }

  function galleryTileHtml(g) {
    return (
      '<div class="col-lg-4 col-md-6 col-12" data-album="' + esc(g.album || 'Events') + '">' +
        '<div class="gallery-tile" tabindex="0" role="button" data-lb-src="' + esc(safeImgUrl(g.imageUrl)) + '" data-lb-title="' + esc(g.title) + '" data-lb-caption="' + esc(g.caption || '') + '">' +
          '<div class="gallery-tile-img">' +
            '<img src="' + esc(safeImgUrl(g.imageUrl)) + '" alt="' + esc(g.title) + '" loading="lazy">' +
            '<span class="gallery-album-pill">' + esc(g.album || 'Events') + '</span>' +
          '</div>' +
          '<div class="gallery-tile-body">' +
            '<h5>' + esc(g.title) + '</h5>' +
            (g.caption ? '<p>' + esc(g.caption) + '</p>' : '') +
            (g.date ? '<small><i class="fa-regular fa-calendar me-1"></i>' + esc(formatDate(g.date)) + '</small>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function bindLightbox() {
    var modal = document.getElementById('schoolLightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'schoolLightbox';
      modal.className = 'school-lightbox';
      modal.innerHTML =
        '<div class="school-lightbox-inner">' +
          '<button type="button" class="school-lightbox-close" aria-label="Close photo">&times;</button>' +
          '<img id="lbImg" src="" alt="">' +
          '<div class="school-lightbox-meta"><h4 id="lbTitle"></h4><p id="lbCaption"></p></div>' +
        '</div>';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.classList.contains('school-lightbox-close')) {
          modal.classList.remove('open');
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') modal.classList.remove('open');
      });
    }
    document.querySelectorAll('.gallery-tile[data-lb-src]').forEach(function (tile) {
      var open = function () {
        document.getElementById('lbImg').src = tile.getAttribute('data-lb-src');
        document.getElementById('lbImg').alt = tile.getAttribute('data-lb-title');
        document.getElementById('lbTitle').textContent = tile.getAttribute('data-lb-title');
        document.getElementById('lbCaption').textContent = tile.getAttribute('data-lb-caption');
        modal.classList.add('open');
      };
      tile.addEventListener('click', open);
      tile.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function renderGallery(items) {
    var list = Array.isArray(items) && items.length ? items : DEFAULT_GALLERY;

    var homeGallery = document.getElementById('homeGalleryGrid');
    if (homeGallery) {
      homeGallery.innerHTML = list.slice(0, 6).map(galleryTileHtml).join('');
    }

    var pageGallery = document.getElementById('galleryPageGrid');
    if (pageGallery) {
      pageGallery.innerHTML = list.map(galleryTileHtml).join('');
      var bar = document.getElementById('albumFilterBar');
      if (bar) {
        var albums = ['All'];
        list.forEach(function (g) {
          var a = g.album || 'Events';
          if (albums.indexOf(a) === -1) albums.push(a);
        });
        bar.innerHTML = albums.map(function (a, i) {
          return '<button type="button" class="grade-filter-btn' + (i === 0 ? ' active' : '') + '" data-album-filter="' + esc(a) + '">' + esc(a === 'All' ? 'All Photos (' + list.length + ')' : a) + '</button>';
        }).join('');
        bar.querySelectorAll('button').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var selected = btn.getAttribute('data-album-filter');
            bar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            pageGallery.querySelectorAll('[data-album]').forEach(function (card) {
              card.style.display = (selected === 'All' || card.getAttribute('data-album') === selected) ? '' : 'none';
            });
          });
        });
      }
    }

    if (homeGallery || pageGallery) bindLightbox();
  }

  function loadDynamicSiteData() {
    if (window.location.protocol === 'file:') {
      applySettings(DEFAULT_SETTINGS);
      renderEvents(DEFAULT_EVENTS);
      renderGallery(DEFAULT_GALLERY);
      return;
    }

    // Pure static data files compiled from Pages CMS content/ folders via GitHub Actions
    Promise.all([
      fetch('data/site-settings.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : DEFAULT_SETTINGS; }).catch(function () { return DEFAULT_SETTINGS; }),
      fetch('data/events.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : DEFAULT_EVENTS; }).catch(function () { return DEFAULT_EVENTS; }),
      fetch('data/gallery.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : DEFAULT_GALLERY; }).catch(function () { return DEFAULT_GALLERY; })
    ]).then(function (res) {
      applySettings(res[0]);
      renderEvents(res[1]);
      renderGallery(res[2]);
    });
  }

  function initGradeFilters() {
    document.querySelectorAll('.grade-filter-bar[data-target]').forEach(function (bar) {
      var targetId = bar.getAttribute('data-target');
      var container = targetId ? document.getElementById(targetId) : null;
      if (!container) return;
      var buttons = bar.querySelectorAll('.grade-filter-btn');
      var cards = container.querySelectorAll('[data-grade-group]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-filter');
          buttons.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          cards.forEach(function (card) {
            var group = card.getAttribute('data-grade-group') || '';
            card.style.display = (filter === 'all' || group.indexOf(filter) !== -1) ? '' : 'none';
          });
        });
      });
    });
  }

  function initCurriculumHashTabs() {
    var hash = (window.location.hash || '').replace('#', '');
    if (!hash) return;
    var tabMap = {
      lkg: '#preprimary',
      ukg: '#preprimary',
      'class-1': '#lower',
      'class-2': '#lower',
      'class-3': '#upper',
      'class-4': '#upper',
      'class-5': '#upper',
      routine: '#routine'
    };
    var targetPane = tabMap[hash];
    if (!targetPane) return;
    var trigger = document.querySelector('a[href="' + targetPane + '"][data-bs-toggle="tab"]');
    if (trigger && window.bootstrap && bootstrap.Tab) {
      bootstrap.Tab.getOrCreateInstance(trigger).show();
    } else if (trigger) {
      trigger.click();
    }
  }

  function initSmoothPreloaderFallback() {
    setTimeout(function () {
      var p = document.querySelector('.preloaders');
      if (p) {
        p.style.transition = 'opacity 0.3s ease';
        p.style.opacity = '0';
        setTimeout(function () { p.style.display = 'none'; }, 320);
      }
    }, 550);
  }

  function initActiveNavLink() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#main-menu a').forEach(function (link) {
      if (link.getAttribute('href') === path) link.classList.add('active');
    });
  }

  function initAdmissionFormDemo() {
    var form = document.getElementById('schoolContactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      var action = form.getAttribute('action') || '';
      // If hosted on GitHub Pages (static) with default mailto/empty action, compose an email cleanly
      if (action === '' || action.indexOf('contact.php') !== -1 || action.indexOf('mailto:') === 0) {
        e.preventDefault();
        var name = (form.querySelector('[name="name"]') || {}).value || '';
        var email = (form.querySelector('[name="email"]') || {}).value || '';
        var phone = (form.querySelector('[name="phone"]') || {}).value || '';
        var grade = (form.querySelector('[name="grade"]') || {}).value || '';
        var subject = (form.querySelector('[name="subject"]') || {}).value || 'Admission Enquiry';
        var message = (form.querySelector('[name="message"]') || {}).value || '';
        var schoolEmail = (document.querySelector('[data-setting-email]') || {}).textContent || DEFAULT_SETTINGS.email;
        var body = 'Parent Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + phone + '\nClass: ' + grade + '\n\n' + message;
        var status = document.getElementById('formStatus');
        if (status) {
          status.textContent = 'Thank you, ' + name + '! Opening your email app to send this enquiry to ' + schoolEmail + ' — or call us at ' + DEFAULT_SETTINGS.phone1 + '.';
          status.style.display = 'block';
        }
        window.location.href = 'mailto:' + encodeURIComponent(schoolEmail) +
          '?subject=' + encodeURIComponent('[Meta Minds] ' + subject) +
          '&body=' + encodeURIComponent(body);
      }
    });
  }

  function initMobileHamPlacement() {
    // Move the mobile menu hamburger inside #navigation so it always aligns with the logo
    setTimeout(function () {
      var ham = document.getElementById('sm_menu_ham');
      var nav = document.getElementById('navigation');
      if (ham && nav && ham.parentNode !== nav) {
        nav.appendChild(ham);
      }
    }, 100);
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadDynamicSiteData();
    initGradeFilters();
    initCurriculumHashTabs();
    initSmoothPreloaderFallback();
    initActiveNavLink();
    initAdmissionFormDemo();
    initMobileHamPlacement();
  });
})();
