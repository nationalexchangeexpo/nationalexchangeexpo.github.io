/* Reusable UI Component Renderers for National Expo 2027 */
window.ExpoComponents = (() => {
  const esc = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const icon = (name) => window.ExpoIcons[name] || '';

  function renderNavbar(data) {
    const links = data.navItems
      .map(
        (item) =>
          `<a class="nav-link" href="#${esc(item.id)}" data-section="${esc(item.id)}">${esc(item.label)}</a>`
      )
      .join('');
    const brandMark = data.aiesecLogoUrl
      ? `<img class="brand-logo" src="${esc(data.aiesecLogoUrl)}" alt="AIESEC logo">`
      : icon('globe');

    return `
      <header class="navbar" id="navbar">
        <div class="container navbar-inner">
          <a href="#top" class="brand" aria-label="National Exchange Expo 2027 Home">
            <span class="brand-mark${data.aiesecLogoUrl ? ' has-logo' : ''}">${brandMark}</span>
            <span>
              National Exchange Expo 2027
              <span class="brand-sub">AIESEC · Global Volunteer</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Main navigation">
            ${links}
          </nav>

          <a class="btn btn-white nav-cta" href="${esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer">
            Join the OC ${icon('arrowRight')}
          </a>

          <button class="nav-toggle" id="navToggle" type="button" aria-label="Open menu" aria-expanded="false">
            ${icon('menu')}
          </button>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile navigation">
          <div class="mobile-drawer-head">
            <strong style="color:#062140;font-size:1.05rem;">National Exchange Expo 2027</strong>
            <button class="modal-close" style="background:#edf5ff;color:#07549b;" id="navClose" type="button" aria-label="Close menu">
              ${icon('close')}
            </button>
          </div>
          <div class="mobile-drawer-links">
            ${data.navItems
              .map(
                (item) =>
                  `<a href="#${esc(item.id)}" class="mobile-nav-link">${esc(item.label)} ${icon('arrowRight')}</a>`
              )
              .join('')}
            <a href="#booking" class="mobile-nav-link">Book a Consultation ${icon('calendar')}</a>
            <a href="${esc(data.registerUrl)}" target="_blank" rel="noopener noreferrer" class="mobile-nav-link">Register for Event ${icon('external')}</a>
            <a href="${esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer" style="background:linear-gradient(135deg,#037ef3,#00a2ff);color:#fff;margin-top:6px;">
              Apply for OC / CC ${icon('external')}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function renderHero(data) {
    const tickerLoop = [...data.tickerItems, ...data.tickerItems]
      .map(
        (label) => `<span class="ticker-item"><span class="spark"></span>${esc(label)}</span>`
      )
      .join('');

    return `
      <section class="hero" id="top">
        <div class="hero-grid-pattern"></div>
        <div class="hero-shape hero-shape-1"></div>
        <div class="hero-shape hero-shape-2"></div>

        <div class="container hero-layout">
          <div>
            <div class="hero-badge">
              <span class="live-dot"></span>
              AIESEC · 3 OC Positions Open
            </div>

            <h1 class="hero-title">
              NATIONAL
              <span class="accent">EXCHANGE</span>
              <span class="accent">EXPO 2027</span>
            </h1>

            <p class="hero-desc">
              Promoting international volunteer opportunities—primarily <strong>Global Volunteer (GV)</strong>—and
              building an energetic Organizing Committee to craft our biggest experience yet.
            </p>

            <div class="hero-actions">
              <a class="btn btn-white" href="${esc(data.registerUrl)}" target="_blank" rel="noopener noreferrer">
                Register Now ยังไม่เปิดนะคับ ${icon('arrowRight')}
              </a>
              <a class="btn btn-glass-dark" href="#teams">
                Explore OC Teams ${icon('users')}
              </a>
              <a class="btn btn-glass-dark" href="${esc(data.bookingUrl)}" target="_blank" rel="noopener noreferrer">
                ${icon('calendar')} ${esc(data.bookingLabel)}
              </a>
            </div>

            <div class="hero-quick-stats">
              <div class="hero-stat-pill">
                ${icon('calendar')} <span>First Weekend, <strong>March 2027</strong></span>
              </div>
              <div class="hero-stat-pill">
                ${icon('users')} <span>Target: <strong>100 Attendees</strong></span>
              </div>
              <div class="hero-stat-pill">
                ${icon('mapPin')} <span>Venue: <strong>TBC</strong></span>
              </div>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-floating-chip top">
              <span class="hero-floating-icon">${icon('sparkles')}</span>
              <span>Youth-Led &amp; Energetic</span>
            </div>

            <div class="hero-card-main tilt-card">
              <div class="hero-card-tag">${icon('globe')} DISCOVER · CONNECT · EXPERIENCE</div>
              <h3>Step Into Your Next Global Story</h3>
              <p>
                Real stories, stage showcases, exhibition booths, and 1-on-1 consultations—built by youth,
                for university students and young people ready to go global.
              </p>

              <div class="hero-product-chips">
                <div class="product-chip">
                  <small>Primary Product</small>
                  <strong>Global Volunteer (GV)</strong>
                </div>
                <div class="product-chip">
                  <small>Secondary Option</small>
                  <strong>Global Internship (GI)</strong>
                </div>
              </div>
            </div>

            <div class="hero-floating-chip bottom">
              <span class="hero-floating-icon">${icon('users')}</span>
              <span>3 OC Roles Hiring</span>
            </div>
          </div>
        </div>
      </section>

      <div class="ticker" aria-hidden="true">
        <div class="ticker-track">${tickerLoop}</div>
      </div>
    `;
  }

  function renderMission(data) {
    const cards = data.mission.focusItems
      .map(
        (item, idx) => `
          <div class="focus-card tilt-card reveal" style="transition-delay:${idx * 75}ms">
            <div class="focus-num">${esc(item.num)}</div>
            <p>${esc(item.text)}</p>
          </div>
        `
      )
      .join('');

    return `
      <section class="section" id="mission">
        <div class="container">
          <div class="section-header reveal">
            <span class="eyebrow"><span class="dot"></span> About the Mission</span>
            <h2 class="section-title">Inspiring Youth to <span class="gradient-text">Go Global</span></h2>
            <p class="section-subtitle">
              National Exchange Expo brings AIESEC's international opportunities to life through real experiences and direct guidance.
            </p>
          </div>

          <div class="mission-grid">
            <div class="mission-feature tilt-card reveal pop-left">
              <div>
                <span class="eyebrow" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.3);color:#fff;">
                  ${icon('globe')} International Experience Expo
                </span>
                <h3>${esc(data.mission.heading)}</h3>
                ${data.mission.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
              </div>

              <div class="mission-tags">
                <span class="mission-tag">Global Volunteer (GV)</span>
                <span class="mission-tag">Global Internship (GI)</span>
                <span class="mission-tag">Real Returnee Stories</span>
              </div>
            </div>

            <div class="focus-grid">
              ${cards}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderOcp(data) {
    const ocp = data.ocp;
    const messageHtml = ocp.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');

    return `
      <section class="section ocp-section" id="ocp">
        <div class="container">
          <div class="section-header center reveal">
            <span class="eyebrow"><span class="dot"></span> Meet the OCP</span>
            <h2 class="section-title">A Message From <span class="gradient-text">${esc(ocp.shortName)}</span></h2>
            <p class="section-subtitle">Leading the vision behind ${esc(ocp.eventLabel)}.</p>
          </div>

          <article class="ocp-card reveal">
            <div class="ocp-media">
              <div class="ocp-portrait-frame">
                <img
                  src="${esc(ocp.portraitUrl)}"
                  alt="${esc(ocp.shortName)} — Organizing Committee President"
                  loading="lazy"
                  data-fallback="portrait"
                />
                <div class="img-fallback is-hidden">
                  <div class="img-fallback-avatar">P</div>
                  <strong>${esc(ocp.shortName)}</strong>
                  <span style="opacity:0.86;font-size:0.86rem;">OCP · National Exchange Expo 2027</span>
                </div>
                <span class="ocp-portrait-badge">POTTER · OCP 2027</span>
              </div>

              <figure class="ocp-polaroid">
                <div class="ocp-polaroid-img">
                  <img
                    src="${esc(ocp.selfieUrl)}"
                    alt="${esc(ocp.selfieCaption)}"
                    loading="lazy"
                    data-fallback="selfie"
                  />
                  <div class="img-fallback is-hidden" style="padding:12px;">
                    <strong style="font-size:0.84rem;">Exchange Expo #2</strong>
                    <span style="font-size:0.72rem;opacity:0.88;">Community Moments</span>
                  </div>
                </div>
                <figcaption>${esc(ocp.selfieCaption)}</figcaption>
              </figure>
            </div>

            <div>
              <span class="ocp-role-pill">${icon('sparkles')} ${esc(ocp.role)}</span>
              <h3 class="ocp-heading">Hey AIESECers!</h3>

              <div class="ocp-message collapsed" id="ocpMessage">
                ${messageHtml}
              </div>

              <button class="ocp-readmore" id="ocpReadMore" type="button" aria-expanded="false">
                <span>อ่านข้อความทั้งหมด</span> ${icon('chevronDown')}
              </button>

              <div class="ocp-signoff">
                <div>
                  <strong>${esc(ocp.name)}</strong>
                  <span>${esc(ocp.role)} · ${esc(ocp.eventLabel)}</span>
                </div>
                <a class="btn btn-primary" href="${esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer">
                  Join Potter's OC ${icon('arrowRight')}
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function renderTeams(data) {
    const teamCards = data.teams
      .map(
        (team, idx) => `
          <button
            type="button"
            class="team-card tilt-card reveal"
            style="transition-delay:${idx * 60}ms"
            data-open-team="${esc(team.id)}"
            aria-label="View details for ${esc(team.name)}"
          >
            <div>
              <div class="team-card-top">
                <span class="team-icon">${icon(team.icon)}</span>
                <span class="team-group-badge">${esc(team.group)}</span>
              </div>
              <h3 style="margin-top:18px;">${esc(team.name)}</h3>
              <p>${esc(team.summary)}</p>
              <div class="team-meta-chips">
                <span class="meta-chip">${esc(team.orgTitle)}</span>
                <span class="meta-chip ${team.ocvpStatus === 'FILLED' ? 'meta-chip-filled' : 'meta-chip-recruiting'}">
                  ${esc(team.ocvpStatus)}
                </span>
                ${team.ocStatus
                  ? `<span class="meta-chip">${esc(team.structureNote)}</span>
                     <span class="meta-chip ${team.ocStatus === 'FILLED' ? 'meta-chip-filled' : 'meta-chip-recruiting'}">
                       ${esc(team.ocStatus)} (${team.ocPositionsAvailable} positions)
                     </span>`
                  : ''}
              </div>
            </div>

            <span class="team-card-action">
              View Roles &amp; KPIs ${icon('arrowRight')}
            </span>
          </button>
        `
      )
      .join('');

    const opTeams = data.teams.filter((t) => t.group === 'Operation Team');
    const mktTeams = data.teams.filter((t) => t.group === 'Marketing Team');
    const renderOrgMember = (team) =>
      team.memberName
        ? `<div class="org-member-status"><strong class="org-member-name">${esc(team.memberName)}</strong></div>`
        : '';

    return `
      <section class="section" id="teams">
        <div class="container">
          <div class="section-header center reveal">
            <span class="eyebrow"><span class="dot"></span> Find Your Team</span>
            <h2 class="section-title">People Behind <span class="gradient-text">the Experience</span></h2>
            <p class="section-subtitle">
              OCVP Program, Finance & Legality และ Delegate Experience filled แล้ว ยกเว้น OCVP Logistics ยังเปิดรับ — ทีม Marketing ก็ยังเปิดรับทั้ง Communication & Campaign และ Creative & Media Production ครับ
            </p>
          </div>

          <div style="text-align:center;" class="reveal">
            <div class="view-switcher" role="tablist" aria-label="Team view mode">
              <button class="switch-btn active" type="button" role="tab" aria-selected="true" data-team-view="cards">
                ${icon('layout')} Role Cards
              </button>
              <button class="switch-btn" type="button" role="tab" aria-selected="false" data-team-view="org">
                ${icon('network')} Team Structure
              </button>
            </div>
          </div>

          <div id="teamCardsView">
            <div class="teams-grid">
              ${teamCards}
            </div>

            <div class="team-cta-strip reveal">
              <div>
                <span class="team-group-badge" style="background:rgba(255,255,255,0.16);color:#a6ecff;">
                  Ready to Challenge Yourself?
                </span>
                <h3>Be Part of the OC!</h3>
                <p>
                  Find the position that matches your skills, review the responsibilities, and submit your application form.
                </p>
              </div>
              <a class="btn btn-white" href="${esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer">
                Apply for OC ${icon('external')}
              </a>
            </div>
          </div>

          <div id="teamOrgView" class="org-wrap is-hidden">
            <div class="org-top">
              <div class="org-node-ocp">
                <small>Team Leader</small>
                <strong>OCP</strong>
                <span style="font-size:0.8rem;opacity:0.9;">Organizing Committee President · Potter</span>
              </div>
            </div>

            <div class="org-tier-label">Operation Teams</div>
            <div class="org-ops-grid">
              ${opTeams
                .map(
                  (t) => `
                    <button type="button" class="org-node" data-open-team="${esc(t.id)}">
                      <small>OCVP</small>
                      <strong>
                        ${esc(t.orgTitle)}
                        <span class="org-status ${t.ocvpStatus === 'FILLED' ? 'org-status-filled' : 'org-status-recruiting'}">
                          ${esc(t.ocvpStatus)}
                        </span>
                      </strong>
                      <div class="org-sub-pills">
                        <span class="org-sub-pill">${esc(t.structureNote)}</span>
                        <span class="org-status ${t.ocStatus === 'FILLED' ? 'org-status-filled' : 'org-status-recruiting'}">
                          ${esc(t.ocStatus)} (${t.ocPositionsAvailable} positions)
                        </span>
                      </div>
                      ${renderOrgMember(t)}
                    </button>
                  `
                )
                .join('')}
            </div>

            <div class="org-tier-label" style="margin-top:28px;">Marketing Team</div>
            <div class="org-mkt-grid">
              ${mktTeams
                .map(
                  (t) => `
                    <button type="button" class="org-node org-node-mkt" data-open-team="${esc(t.id)}">
                      <small>
                        ${esc(t.orgTitle)}
                        <span class="org-status ${t.ocvpStatus === 'FILLED' ? 'org-status-filled' : 'org-status-recruiting'}">
                          ${esc(t.ocvpStatus)}
                        </span>
                      </small>
                      <strong>${esc(t.structureNote)}</strong>
                      <div class="org-sub-pills">
                        <span class="org-sub-pill">Tap to view Roles &amp; KPIs</span>
                      </div>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderDetails(data) {
    const cards = data.eventDetails
      .map(
        (d, idx) => `
          <div class="detail-card tilt-card reveal ${d.featured ? 'featured' : ''}" style="transition-delay:${idx * 80}ms">
            <div class="detail-icon">${icon(d.icon)}</div>
            <div class="detail-label">${esc(d.label)}</div>
            <div class="detail-value" ${d.isCounter ? `data-count-target="${esc(d.value)}"` : ''}>
              ${d.isCounter ? '0' : esc(d.value)}
            </div>
            ${
              d.subvalue
                ? `<div style="font-size:1.18rem;font-weight:700;color:#037ef3;margin-bottom:8px;">${esc(d.subvalue)}</div>`
                : ''
            }
            <p class="detail-note">${esc(d.note)}</p>
            ${d.badge ? `<span class="tbc-pill">${icon('clock')} ${esc(d.badge)}</span>` : ''}
          </div>
        `
      )
      .join('');

    return `
      <section class="section" id="details" style="background:linear-gradient(180deg,#f6faff,#ebf4ff 55%,#f6faff);">
        <div class="container">
          <div class="section-header center reveal">
            <span class="eyebrow"><span class="dot"></span> Event Details</span>
            <h2 class="section-title">Save the <span class="gradient-text">Window</span></h2>
            <p class="section-subtitle">
              Confirmed headline facts for National Exchange Expo 2027—unconfirmed items are clearly marked until finalized.
            </p>
          </div>

          <div class="details-grid">
            ${cards}
          </div>
        </div>
      </section>
    `;
  }

  function renderBooking(data) {
    const dayCells = Array.from({ length: 14 }, (_, i) => {
      const day = i + 1;
      const isHighlight = day === 6 || day === 7;
      return `<div class="booking-cal-cell ${isHighlight ? 'active' : ''}">${day}</div>`;
    }).join('');

    return `
      <section class="section" id="booking">
        <div class="container">
          <div class="booking-banner reveal">
            <div>
              <span class="eyebrow" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.3);color:#fff;">
                ${icon('sparkles')} Let's Connect
              </span>
              <h2>Book a Consultation</h2>
              <p>
                Have questions about the event or interested in joining our OC team? 
                Whether you want to learn more or have already submitted your OC application, book a chat with me to discuss everything!
              </p>

              <a class="btn btn-white" href="${esc(data.bookingUrl)}" target="_blank" rel="noopener noreferrer">
                ${icon('calendar')} ${esc(data.bookingLabel)} ${icon('arrowRight')}
              </a>

              <div class="booking-note">Choose your preferred date and time to get started.</div>
            </div>

            <div class="booking-visual-card tilt-card" aria-hidden="true">
              <div class="booking-cal-head">
                <strong>Google Calendar</strong>
                <span style="font-size:0.74rem;font-weight:700;color:#037ef3;background:#edf5ff;padding:4px 10px;border-radius:999px;">
                  1-on-1 Session
                </span>
              </div>
              <div class="booking-cal-grid">${dayCells}</div>
              <div class="booking-cal-slot">
                ${icon('clock')} Pick your preferred date &amp; time slot
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderDirection(data) {
    const total = data.directionTable.length;
    const confirmedCount = data.directionTable.filter((r) => r.status === 'Confirmed').length;
    const openCount = total - confirmedCount;

    return `
      <section class="section" id="direction">
        <div class="container">
          <div class="section-header reveal">
            <span class="eyebrow"><span class="dot"></span> Direction &amp; Event Information</span>
            <h2 class="section-title">Event Strategy <span class="gradient-text">Framework</span></h2>
            <p class="section-subtitle">
              Filter by status to see what is already confirmed versus open for OC team discussion.
            </p>
          </div>

          <div class="filter-bar reveal">
            <div class="filter-pills" role="group" aria-label="Filter direction items">
              <button type="button" class="filter-pill active" data-dir-filter="All">All (${total})</button>
              <button type="button" class="filter-pill" data-dir-filter="Confirmed">Confirmed (${confirmedCount})</button>
              <button type="button" class="filter-pill" data-dir-filter="Open Discussion">Open Discussion (${openCount})</button>
            </div>
            <span style="font-size:0.86rem;color:#5d7a96;font-weight:600;" id="directionCount">
              Showing ${total} items
            </span>
          </div>

          <div class="direction-table-wrap reveal">
            <table class="direction-table">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Current Direction</th>
                  <th>Status</th>
                  <th>Notes / Team Input</th>
                </tr>
              </thead>
              <tbody id="directionTableBody"></tbody>
            </table>
          </div>

          <div class="direction-mobile-list" id="directionMobileList"></div>
        </div>
      </section>
    `;
  }

  function renderDirectionRows(rows) {
    const desktop = rows
      .map((r) => {
        const cls = r.status === 'Confirmed' ? 'status-confirmed' : 'status-open';
        return `
          <tr>
            <td class="direction-area">${esc(r.area)}</td>
            <td>${esc(r.direction)}</td>
            <td><span class="status-badge ${cls}">${r.status === 'Confirmed' ? icon('check') : icon('clock')} ${esc(r.status)}</span></td>
            <td style="color:${r.notes ? '#0f2944' : '#8aa2ba'};">${r.notes ? esc(r.notes) : '—'}</td>
          </tr>
        `;
      })
      .join('');

    const mobile = rows
      .map((r) => {
        const cls = r.status === 'Confirmed' ? 'status-confirmed' : 'status-open';
        return `
          <div class="direction-mcard">
            <div class="direction-mcard-head">
              <h4>${esc(r.area)}</h4>
              <span class="status-badge ${cls}">${esc(r.status)}</span>
            </div>
            <p>${esc(r.direction)}</p>
            ${r.notes ? `<div class="direction-mcard-note"><strong>Note:</strong> ${esc(r.notes)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    return { desktop, mobile };
  }

  function renderFooter(data) {
    return `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand" style="color:#fff;margin-bottom:12px;">
                <span class="brand-mark">${icon('globe')}</span>
                <span>
                  National Exchange Expo 2027
                  <span class="brand-sub">AIESEC · Global Volunteer</span>
                </span>
              </div>
              <p style="margin:0;max-width:340px;font-size:0.9rem;color:rgba(215,236,255,0.8);">
                Promoting international opportunities and recruiting the Organizing Committee for National Exchange Expo 2027.
              </p>
            </div>

            <div>
              <h4>Explore</h4>
              <ul class="footer-links">
                ${data.navItems
                  .map((i) => `<li><a href="#${esc(i.id)}">${esc(i.label)}</a></li>`)
                  .join('')}
              </ul>
            </div>

            <div>
              <h4>Take Action</h4>
              <ul class="footer-links">
                <li><a href="${esc(data.registerUrl)}" target="_blank" rel="noopener noreferrer">Register for Event (Tally)</a></li>
                <li><a href="${esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer">Apply for OC / CC</a></li>
                <li><a href="${esc(data.bookingUrl)}" target="_blank" rel="noopener noreferrer">${esc(data.bookingLabel)}</a></li>
                <li><a href="#top">Back to Top</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2027 National Exchange Expo 2027 · AIESEC</span>
            <span>Venue &amp; exact dates: To Be Confirmed</span>
          </div>
        </div>
      </footer>

      <button class="back-to-top" id="backToTop" type="button" aria-label="Back to top">
        ${icon('arrowUp')}
      </button>

      <div class="modal-backdrop" id="teamModal" aria-hidden="true">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="teamModalTitle">
          <div class="modal-head">
            <div>
              <span class="team-group-badge" id="teamModalGroup" style="background:rgba(255,255,255,0.18);color:#fff;"></span>
              <h3 id="teamModalTitle"></h3>
              <p id="teamModalMeta"></p>
            </div>
            <button class="modal-close" id="teamModalClose" type="button" aria-label="Close modal">
              ${icon('close')}
            </button>
          </div>
          <div class="modal-body" id="teamModalBody"></div>
          <div class="modal-foot" id="teamModalFoot">
            <span style="font-size:0.84rem;color:#5d7a96;">Ready to join this team?</span>
            <a class="btn btn-primary" href="${esc(data.applyUrl)}" target="_blank" rel="noopener noreferrer">
              Apply for OC / CC ${icon('external')}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderNavbar,
    renderHero,
    renderMission,
    renderOcp,
    renderTeams,
    renderDetails,
    renderBooking,
    renderDirection,
    renderDirectionRows,
    renderFooter,
    esc,
    icon
  };
})();
