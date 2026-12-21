/* ==========================================================================
   Meta Minds Elementary School — Dynamic Content Powered by GitHub + Pages CMS
   Loads data/site-settings.json, data/home.json, data/classes.json,
   data/teachers.json, data/testimonials.json, data/events.json, and
   data/gallery.json so ONLY the 2 GitHub developers can edit everything!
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
      if (s[key] != null && s[key] !== '') el.textContent = s[key];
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

  function applyHomeData(home) {
    if (!home || typeof home !== 'object') return;
    document.querySelectorAll('[data-home]').forEach(function (el) {
      var key = el.getAttribute('data-home');
      if (home[key] != null && home[key] !== '') el.textContent = home[key];
    });
    document.querySelectorAll('[data-home-img]').forEach(function (el) {
      var key = el.getAttribute('data-home-img');
      if (home[key]) el.setAttribute('src', safeImgUrl(home[key]));
    });
    document.querySelectorAll('[data-home-bg]').forEach(function (el) {
      var key = el.getAttribute('data-home-bg');
      if (home[key]) el.style.backgroundImage = 'url("' + safeImgUrl(home[key]) + '")';
    });
  }

  function bindGradeFilterBar(bar, container) {
    if (!bar || !container) return;
    var buttons = bar.querySelectorAll('.grade-filter-btn');
    buttons.forEach(function (btn) {
      if (btn.getAttribute('data-bound') === '1') return;
      btn.setAttribute('data-bound', '1');
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        container.querySelectorAll('[data-grade-group]').forEach(function (card) {
          var group = card.getAttribute('data-grade-group') || '';
          card.style.display = (filter === 'all' || group.indexOf(filter) !== -1) ? '' : 'none';
        });
      });
    });
  }

  function classBadgeClass(color) {
    if (color === 'mint') return ' class="badge-mint"';
    if (color === 'sky') return ' class="badge-sky"';
    if (color === 'coral') return ' class="badge-coral"';
    return '';
  }

  function renderClasses(list) {
    if (!Array.isArray(list) || !list.length) return;
    var html = list.map(function (c) {
      var id = encodeURIComponent(c.id || '');
      return (
        '<div class="col-lg-4 col-md-6 col-sm-12" data-grade-group="' + esc(c.group || 'preprimary') + '">' +
          '<div class="single_course">' +
            '<div class="single_c_img">' +
              '<a href="course_details.html#' + id + '"><img src="' + esc(safeImgUrl(c.image)) + '" class="img-fluid" alt="' + esc(c.title) + '"></a>' +
              '<span' + classBadgeClass(c.badgeColor) + '>' + esc(c.badge || '') + '</span>' +
            '</div>' +
            '<div class="course-card-body">' +
              '<div class="age-pill"><i class="fa-solid fa-child-reaching me-1"></i> ' + esc(c.age || '') + '</div>' +
              '<h4><a href="course_details.html#' + id + '">' + esc(c.title || '') + '</a></h4>' +
              '<p class="card-desc">' + esc(c.desc || '') + '</p>' +
              '<div class="course-meta">' +
                (c.timing ? '<span><i class="fa-regular fa-clock"></i> ' + esc(c.timing) + '</span>' : '') +
                (c.ratio ? '<span><i class="fa-solid fa-users"></i> ' + esc(c.ratio) + '</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="price">' +
              '<span>' + esc(c.fee || '') + '</span>' +
              '<a href="course_details.html#' + id + '">Explore <i class="fa-solid fa-arrow-right"></i></a>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    ['homeClassGrid', 'allClassesGrid'].forEach(function (gridId) {
      var grid = document.getElementById(gridId);
      if (grid) {
        grid.innerHTML = html;
        var bar = document.querySelector('.grade-filter-bar[data-target="' + gridId + '"]');
        bindGradeFilterBar(bar, grid);
      }
    });

    // Update footer / curriculum class summaries if present
    var detailsList = document.getElementById('classSubjectsList');
    if (detailsList) {
      detailsList.innerHTML = list.map(function (c) {
        return (
          '<div class="col-md-6 mb-3" id="' + esc(c.id || '') + '">' +
            '<div class="p-3 bg-white rounded-4 border" style="border-color:#E5EDF7 !important;height:100%;">' +
              '<div class="d-flex align-items-center justify-content-between mb-1">' +
                '<strong style="font-family:\'Fredoka\',sans-serif;font-size:18px;color:#1E2D5B;">' + esc(c.title) + '</strong>' +
                '<span class="event-date-pill">' + esc(c.age || '') + '</span>' +
              '</div>' +
              '<p style="font-size:14px;margin-bottom:6px;">' + esc(c.desc || '') + '</p>' +
              (c.subjects ? '<small style="color:#2563EB;font-weight:700;"><i class="fa-solid fa-book-open me-1"></i>' + esc(c.subjects) + '</small>' : '') +
            '</div>' +
          '</div>'
        );
      }).join('');
    }
  }

  function teacherCardHtml(t, colClass) {
    var href = 'ins_details.html?id=' + encodeURIComponent(t.id || '');
    return (
      '<div class="' + colClass + '">' +
        '<div class="our-team leader-card">' +
          '<div class="row align-items-center g-3">' +
            '<div class="col-sm-5">' +
              '<div class="team-content">' +
                '<a href="' + href + '"><img src="' + esc(safeImgUrl(t.photo)) + '" alt="' + esc(t.name) + '"></a>' +
              '</div>' +
            '</div>' +
            '<div class="col-sm-7 text-start">' +
              '<div class="team-prof">' +
                '<h3>' + esc(t.name || '') + '</h3>' +
                '<span>' + esc(t.role || '') + '</span>' +
                '<p class="mt-2 mb-2" style="font-size:15px;line-height:1.55;">' + esc(t.shortBio || '') + '</p>' +
              '</div>' +
              '<div class="sth_det2">' +
                (t.experience ? '<span class="ti-medall"> <u>' + esc(t.experience) + '</u></span>' : '') +
                (t.qualification ? '<span class="ti-star"> <u>' + esc(t.qualification) + '</u></span>' : '') +
              '</div>' +
              '<a href="' + href + '" class="btn_outline mt-2" style="padding:7px 18px;font-size:14px;">View Profile <i class="fa-solid fa-arrow-right"></i></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderTeachers(list) {
    if (!Array.isArray(list) || !list.length) return;
    var colClass = list.length === 1 ? 'col-lg-8 mx-auto' : 'col-lg-6 col-md-12';
    var html = list.map(function (t) { return teacherCardHtml(t, colClass); }).join('');

    ['homeTeachersGrid', 'teachersPageGrid'].forEach(function (gridId) {
      var grid = document.getElementById(gridId);
      if (grid) grid.innerHTML = html;
    });

    var profileWrap = document.getElementById('teacherProfileWrap');
    if (profileWrap) {
      var params = new URLSearchParams(window.location.search);
      var id = params.get('id');
      var teacher = (id && list.find(function (t) { return t.id === id; }))
        || list.find(function (t) { return t.isPrincipal; })
        || list[0];

      var paras = String(teacher.fullMessage || teacher.shortBio || '').split(/\n+/).filter(Boolean).map(function (p) {
        return '<p>' + esc(p) + '</p>';
      }).join('');

      var otherLinks = list.length > 1
        ? '<div class="mt-4 pt-3" style="border-top:2px dashed #E5EDF7;">' +
            '<div class="mb-2"><strong style="color:#1E2D5B;">Meet Our Teachers:</strong></div>' +
            '<div class="d-flex flex-wrap gap-2">' +
              list.map(function (t) {
                var activeStyle = t.id === teacher.id ? 'background:#1E2D5B;color:#fff;border-color:#1E2D5B;' : '';
                return '<a href="ins_details.html?id=' + encodeURIComponent(t.id) + '" class="btn_outline" style="padding:7px 16px;font-size:13.5px;box-shadow:none;' + activeStyle + '">' + esc(t.name) + '</a>';
              }).join('') +
            '</div>' +
          '</div>'
        : '';

      profileWrap.innerHTML =
        '<div class="single_agent" style="border-radius:30px;border:2px solid #E5EDF7;">' +
          '<div class="row align-items-center g-4">' +
            '<div class="col-lg-4 text-center">' +
              '<img src="' + esc(safeImgUrl(teacher.photo)) + '" class="img-fluid" alt="' + esc(teacher.name) + '" style="border-radius:26px;border:5px solid #FFF8DF;box-shadow:0 12px 28px rgba(30,45,91,0.12);max-width:300px;width:100%;aspect-ratio:1/1;object-fit:cover;">' +
            '</div>' +
            '<div class="col-lg-8">' +
              '<div class="single_agent_content">' +
                '<span class="section-badge"><i class="fa-solid fa-quote-left"></i> ' + (teacher.isPrincipal ? 'Principal\'s Message' : 'Teacher Profile') + '</span>' +
                '<h4 style="margin-top:8px;">' + esc(teacher.name) + '</h4>' +
                '<h5>' + esc(teacher.role || '') + (teacher.qualification ? ' &bull; ' + esc(teacher.qualification) : '') + (teacher.experience ? ' &bull; ' + esc(teacher.experience) : '') + '</h5>' +
                paras +
                '<ul>' +
                  (teacher.favoriteActivity ? '<li><i class="fa-solid fa-star"></i> <strong>Favorite Activity:</strong> ' + esc(teacher.favoriteActivity) + '</li>' : '') +
                  (teacher.email ? '<li><i class="fa-solid fa-envelope"></i> <a href="mailto:' + esc(teacher.email) + '">' + esc(teacher.email) + '</a></li>' : '') +
                  (teacher.phone ? '<li><i class="fa-solid fa-phone"></i> <a href="tel:' + esc(teacher.phone.replace(/\s+/g, '')) + '">' + esc(teacher.phone) + '</a></li>' : '') +
                '</ul>' +
                '<div class="d-flex flex-wrap gap-3 mt-4">' +
                  '<a href="contact.html" class="btn_one"><i class="fa-solid fa-calendar-check"></i> Schedule a Visit</a>' +
                  '<a href="instructor.html" class="btn_outline"><i class="fa-solid fa-users"></i> All Teachers</a>' +
                '</div>' +
                otherLinks +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
  }

  function renderTestimonials(list) {
    var slider = document.getElementById('testimonial-slider');
    if (!slider || !Array.isArray(list) || !list.length) return;
    var colorMap = { coral: 'sc_one', sky: 'sc_two', yellow: 'sc_three', mint: 'sc_four' };
    var html = list.map(function (item) {
      var cls = colorMap[item.color] || 'sc_one';
      var initials = item.initials || String(item.parentName || 'P').slice(0, 2).toUpperCase();
      return (
        '<div class="testimonial">' +
          '<div class="testimonial_content">' +
            '<i class="ti-star"></i><i class="ti-star"></i><i class="ti-star"></i><i class="ti-star"></i><i class="ti-star"></i>' +
            '<p>&ldquo;' + esc(item.quote || '') + '&rdquo;</p>' +
          '</div>' +
          '<div class="testi_pic_title">' +
            '<div class="parent-initials ' + cls + '">' + esc(initials) + '</div>' +
            '<div><h4>' + esc(item.parentName || '') + '</h4><p>' + esc(item.childInfo || '') + '</p></div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    if (window.jQuery && jQuery(slider).data('owlCarousel')) {
      try {
        jQuery(slider).data('owlCarousel').destroy();
      } catch (e) { /* ignore */ }
    }
    slider.innerHTML = html;
    if (window.jQuery && jQuery.fn.owlCarousel) {
      jQuery(slider).owlCarousel({
        items: 1,
        itemsDesktop: [1000, 1],
        itemsDesktopSmall: [980, 1],
        itemsTablet: [768, 1],
        itemsMobile: [650, 1],
        pagination: true,
        navigation: true,
        navigationText: ['', ''],
        slideSpeed: 1000,
        autoPlay: false
      });
    }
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

  function renderEvents(list) {
    if (!Array.isArray(list) || !list.length) return;
    var homeGrid = document.getElementById('homeEventsGrid');
    if (homeGrid) homeGrid.innerHTML = list.slice(0, 3).map(eventCardHtml).join('');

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
        if (e.target === modal || e.target.classList.contains('school-lightbox-close')) modal.classList.remove('open');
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

  function renderGallery(list) {
    if (!Array.isArray(list) || !list.length) return;
    var homeGallery = document.getElementById('homeGalleryGrid');
    if (homeGallery) homeGallery.innerHTML = list.slice(0, 6).map(galleryTileHtml).join('');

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

  function fetchJson(path) {
    return fetch(path, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function loadDynamicSiteData() {
    if (window.location.protocol === 'file:') {
      applySettings(DEFAULT_SETTINGS);
      return;
    }
    Promise.all([
      fetchJson('data/site-settings.json'),
      fetchJson('data/home.json'),
      fetchJson('data/classes.json'),
      fetchJson('data/teachers.json'),
      fetchJson('data/testimonials.json'),
      fetchJson('data/events.json'),
      fetchJson('data/gallery.json')
    ]).then(function (res) {
      applySettings(res[0]);
      applyHomeData(res[1]);
      renderClasses(res[2]);
      renderTeachers(res[3]);
      renderTestimonials(res[4]);
      renderEvents(res[5]);
      renderGallery(res[6]);
    });
  }

  function initGradeFilters() {
    document.querySelectorAll('.grade-filter-bar[data-target]').forEach(function (bar) {
      var targetId = bar.getAttribute('data-target');
      var container = targetId ? document.getElementById(targetId) : null;
      bindGradeFilterBar(bar, container);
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
    setTimeout(function () {
      var ham = document.getElementById('sm_menu_ham');
      var nav = document.getElementById('navigation');
      if (ham && nav && ham.parentNode !== nav) nav.appendChild(ham);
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
