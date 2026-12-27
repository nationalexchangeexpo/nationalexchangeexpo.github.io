/* App bootstrap & interactive behaviors for National Expo 2027 */
(() => {
  const data = window.ExpoData;
  const C = window.ExpoComponents;
  const app = document.getElementById('app');

  if (!app || !data || !C) return;

  // Render full layout from reusable components
  app.innerHTML = [
    '<div class="scroll-progress" id="scrollProgress"></div>',
    '<div class="bg-orb bg-orb-1" aria-hidden="true"></div>',
    '<div class="bg-orb bg-orb-2" aria-hidden="true"></div>',
    C.renderNavbar(data),
    '<main>',
    C.renderHero(data),
    C.renderMission(data),
    C.renderOcp(data),
    C.renderTeams(data),
    C.renderDetails(data),
    C.renderBooking(data),
    C.renderDirection(data),
    '</main>',
    C.renderFooter(data)
  ].join('');

  // Render Direction Table (initial: All)
  const tbody = document.getElementById('directionTableBody');
  const mobileList = document.getElementById('directionMobileList');
  const dirCount = document.getElementById('directionCount');

  function updateDirectionTable(filter = 'All') {
    const filtered =
      filter === 'All'
        ? data.directionTable
        : data.directionTable.filter((row) => row.status === filter);
    const rendered = C.renderDirectionRows(filtered);
    tbody.innerHTML = rendered.desktop;
    mobileList.innerHTML = rendered.mobile;
    dirCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
  }

  updateDirectionTable('All');

  document.querySelectorAll('[data-dir-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dir-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateDirectionTable(btn.dataset.dirFilter);
    });
  });

  // Scroll-dependent UI: progress bar, sticky navbar, back-to-top, active nav pill
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    progressBar.style.width = `${pct}%`;
    navbar.classList.toggle('scrolled', scrollY > 40);
    backToTop.classList.toggle('visible', scrollY > 480);

    let current = '';
    data.navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top <= 260) current = item.id;
    });
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      current = data.navItems[data.navItems.length - 1].id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Drawer
  const drawer = document.getElementById('mobileDrawer');
  const navToggle = document.getElementById('navToggle');
  const navClose = document.getElementById('navClose');

  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  navToggle.addEventListener('click', () => setDrawer(true));
  navClose.addEventListener('click', () => setDrawer(false));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // Scroll Pop-In Reveal Observer + Count-Up for Target 150
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    const target = Number(el.dataset.countTarget || 0);
    if (!target) return;
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1150;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        entry.target.querySelectorAll('[data-count-target]').forEach(animateCounter);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Subtle 3D Tilt + Cursor Spotlight Glow (desktop pointer only)
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y - rect.height / 2) / rect.height) * -6;
        const ry = ((x - rect.width / 2) / rect.width) * 6;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // OCP Message Read More Toggle
  const ocpMessage = document.getElementById('ocpMessage');
  const ocpReadMore = document.getElementById('ocpReadMore');

  if (ocpMessage && ocpReadMore) {
    ocpReadMore.addEventListener('click', () => {
      const expanded = !ocpMessage.classList.contains('collapsed');
      ocpMessage.classList.toggle('collapsed', expanded);
      ocpReadMore.setAttribute('aria-expanded', String(!expanded));
      ocpReadMore.querySelector('span').textContent = expanded
        ? 'อ่านข้อความทั้งหมด'
        : 'ย่อข้อความ';
    });
  }

  // Graceful Fallback for Google Drive Images (when not signed in to Drive)
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    const showFallback = () => {
      img.classList.add('is-hidden');
      const fallback = img.parentElement?.querySelector('.img-fallback');
      if (fallback) fallback.classList.remove('is-hidden');
    };
    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  });

  // Team View Switcher (Role Cards vs Org Chart)
  const cardsView = document.getElementById('teamCardsView');
  const orgView = document.getElementById('teamOrgView');
  document.querySelectorAll('[data-team-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.teamView;
      document.querySelectorAll('[data-team-view]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      cardsView.classList.toggle('is-hidden', mode !== 'cards');
      orgView.classList.toggle('is-hidden', mode !== 'org');
    });
  });

  // Interactive Team Details Pop-Up Modal
  const modal = document.getElementById('teamModal');
  const modalGroup = document.getElementById('teamModalGroup');
  const modalTitle = document.getElementById('teamModalTitle');
  const modalMeta = document.getElementById('teamModalMeta');
  const modalBody = document.getElementById('teamModalBody');
  const modalClose = document.getElementById('teamModalClose');
  const modalFoot = document.getElementById('teamModalFoot');

  function openTeamModal(teamId) {
    const team = data.teams.find((t) => t.id === teamId);
    if (!team) return;

    modalGroup.textContent = team.group;
    modalTitle.textContent = `${team.name}`;
    modalMeta.textContent = `${team.orgTitle} · ${team.structureNote}`;

    modalBody.innerHTML = `
      <div class="modal-block">
        <h4>${C.icon('clipboard')} Roles &amp; Responsibilities</h4>
        <ol class="modal-list">
          ${team.roles.map((r) => `<li>${C.esc(r)}</li>`).join('')}
        </ol>
      </div>

      <div class="modal-block">
        <h4>${C.icon('target')} Key Performance Indicators (KPIs)</h4>
        <div class="modal-kpi-grid">
          ${team.kpis.map((k) => `<span class="kpi-chip">${C.esc(k)}</span>`).join('')}
        </div>
      </div>

      <div class="modal-block">
        <h4>${C.icon('clock')} Working Conditions</h4>
        <div class="modal-conditions">
          ${data.workingConditions.map((w) => `<div>• ${C.esc(w)}</div>`).join('')}
        </div>
      </div>
    `;

    const hasOpenPosition =
      team.ocvpStatus === 'RECRUITING' || team.ocStatus === 'RECRUITING';
    modalFoot.classList.toggle('is-hidden', !hasOpenPosition);
    modalFoot.innerHTML = !hasOpenPosition
      ? ''
      : `
          <span style="font-size:0.84rem;color:#5d7a96;">Ready to join this team?</span>
          <a class="btn btn-primary" href="${C.esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer">
            Apply for OC / CC ${C.icon('external')}
          </a>
        `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeTeamModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-team]').forEach((el) => {
    el.addEventListener('click', () => openTeamModal(el.dataset.openTeam));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTeamModal(el.dataset.openTeam);
      }
    });
  });

  modalClose.addEventListener('click', closeTeamModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeTeamModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeTeamModal();
      if (drawer.classList.contains('open')) setDrawer(false);
    }
  });
})();
