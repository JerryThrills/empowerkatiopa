const KatiopaApp = {
  lang: localStorage.getItem('ek_lang') || 'en',

  init() {
    KatiopaAPI.init();
    this.renderSharedChrome();
    this.applyLanguage(this.lang);
    this.bindGlobalEvents();
    this.routePageInit();
  },

  t(key) {
    return (KATIOPA_I18N[this.lang] && KATIOPA_I18N[this.lang][key]) || KATIOPA_I18N.en[key] || key;
  },

  applyLanguage(lang) {
    this.lang = lang;
    localStorage.setItem('ek_lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (this.t(k)) el.textContent = this.t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (this.t(k)) el.setAttribute('placeholder', this.t(k));
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    this.routePageInit();
  },

  renderSharedChrome() {
    const isAdmin = window.location.pathname.includes('/admin');
    if (isAdmin) return;

    const activePage = window.location.pathname.split('/').pop() || 'index.html';
    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="topbar">
          <div class="container topbar-inner">
            <div class="topbar-left">
              <span class="topbar-badge">PILOT 2026</span>
              <span data-i18n="topbar_location">Ouagadougou, Burkina Faso • Regional Pilot Gateway</span>
            </div>
            <div class="topbar-right">
              <a href="mailto:contact@empowerkatiopa.com">contact@empowerkatiopa.com</a>
              <div class="lang-switch" role="group" aria-label="Language selector">
                <button type="button" class="lang-btn ${this.lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
                <button type="button" class="lang-btn ${this.lang === 'fr' ? 'active' : ''}" data-lang="fr">FR</button>
              </div>
              <a href="admin/login.html" style="color:var(--gold-bright);font-weight:700;" data-i18n="topbar_admin">Admin Control Centre</a>
            </div>
          </div>
        </div>
        <header class="site-header">
          <div class="container nav-wrapper">
            <a href="index.html" class="brand-logo">
              <img src="assets/img/logo.png" alt="Empower Katiopa Logo">
              <div>
                <div class="brand-title">EMPOWER KATIOPA</div>
                <div class="brand-sub">Business Readiness & Trade</div>
              </div>
            </a>
            <button type="button" class="mobile-toggle" id="mobileMenuBtn" aria-label="Toggle Menu">☰</button>
            <ul class="main-nav" id="mainNav">
              <li><a href="index.html" class="nav-link ${activePage === 'index.html' ? 'active' : ''}" data-i18n="nav_home">Home</a></li>
              <li><a href="trade.html" class="nav-link ${activePage === 'trade.html' ? 'active' : ''}" data-i18n="nav_trade">Trade</a></li>
              <li><a href="invest.html" class="nav-link ${activePage === 'invest.html' ? 'active' : ''}" data-i18n="nav_invest">Invest</a></li>
              <li class="has-mega">
                <a href="business-support.html" class="nav-link ${activePage === 'business-support.html' ? 'active' : ''}">
                  <span data-i18n="nav_support">Business Support</span> ▾
                </a>
                <div class="mega-menu">
                  <div class="mega-col">
                    <span class="mega-step" data-i18n="mega_start">START • Assess & Structure</span>
                    <h4>Foundation</h4>
                    <a href="business-support.html?need=01#request-form" class="mega-item">
                      <strong>01. Business Assessment & Development</strong>
                      <span>Needs diagnosis & structural priorities</span>
                    </a>
                    <a href="business-support.html?need=02#request-form" class="mega-item">
                      <strong>02. Business Preparation</strong>
                      <span>Company profiles & technical product sheets</span>
                    </a>
                  </div>
                  <div class="mega-col">
                    <span class="mega-step" data-i18n="mega_grow">GROW • Visibility & Advisory</span>
                    <h4>Capability</h4>
                    <a href="business-support.html?need=03#request-form" class="mega-item">
                      <strong>03. Marketing & Digital Visibility</strong>
                      <span>Branding, promotion & B2B presence</span>
                    </a>
                    <a href="business-support.html?need=04#request-form" class="mega-item">
                      <strong>04. Training & Advisory</strong>
                      <span>Coaching & practical trade workshops</span>
                    </a>
                  </div>
                  <div class="mega-col">
                    <span class="mega-step" data-i18n="mega_ready">GET READY • Finance & Standards</span>
                    <h4>Credibility</h4>
                    <a href="business-support.html?need=05#request-form" class="mega-item">
                      <strong>05. Finance & Investment Readiness</strong>
                      <span>Financial structuring & partner orientation</span>
                    </a>
                    <a href="business-support.html?need=06#request-form" class="mega-item">
                      <strong>06. Certification, Labelling & Compliance</strong>
                      <span>Standards, export labels & compliance</span>
                    </a>
                  </div>
                  <div class="mega-col">
                    <span class="mega-step" data-i18n="mega_connect">CONNECT • Reach Buyers</span>
                    <h4>Market Access</h4>
                    <a href="business-support.html?need=07#request-form" class="mega-item">
                      <strong>07. Market Readiness & Connections</strong>
                      <span>Qualified buyer engagement & B2B enquiries</span>
                    </a>
                  </div>
                  <div class="mega-footer-bar">
                    <span style="font-size:0.88rem;color:#EAEAF0;">Need tailored support for your enterprise? Submit a structured intake request.</span>
                    <a href="business-support.html#request-form" class="btn-gold" style="padding:8px 18px;font-size:0.82rem;">Request Support →</a>
                  </div>
                </div>
              </li>
              <li><a href="become-supplier.html" class="nav-link nav-cta ${activePage === 'become-supplier.html' ? 'active' : ''}" data-i18n="nav_supplier">Become a Supplier</a></li>
              <li><a href="power-education.html" class="nav-link ${activePage === 'power-education.html' ? 'active' : ''}" data-i18n="nav_education">Power Education</a></li>
              <li><a href="about.html" class="nav-link ${activePage === 'about.html' ? 'active' : ''}" data-i18n="nav_about">About</a></li>
            </ul>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <section class="partner-strip">
          <div class="container">
            <p style="text-align:center;font-size:0.78rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--text-muted);margin-bottom:18px;">
              Institutional Alignment & Pilot Ecosystem Partners
            </p>
            <div class="partner-logos">
              <div class="partner-pill">EMPOWER KATIOPA</div>
              <div class="partner-pill">BURKINA FASO PILOT COHORT</div>
              <div class="partner-pill">MEBF ECOSYSTEM</div>
              <div class="partner-pill">VISION METRIK ADVISORY</div>
              <div class="partner-pill">PAN-AFRICAN TRADE NETWORK</div>
            </div>
          </div>
        </section>
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
                  <img src="assets/img/logo.png" alt="Empower Katiopa" style="height:50px;">
                  <strong style="color:var(--white);font-size:1.1rem;">EMPOWER KATIOPA</strong>
                </div>
                <p style="font-size:0.9rem;line-height:1.65;" data-i18n="footer_tagline">
                  More than a trade hub—a managed gateway connecting business readiness, verified African production, and strategic investment.
                </p>
              </div>
              <div class="footer-col">
                <h4 data-i18n="footer_col1">Platform Gateways</h4>
                <ul>
                  <li><a href="trade.html">Verified Trade Directory</a></li>
                  <li><a href="invest.html">Investment Opportunities</a></li>
                  <li><a href="become-supplier.html">Supplier Onboarding Pilot</a></li>
                  <li><a href="power-education.html">Power Education Hub</a></li>
                  <li><a href="about.html">Leadership & Vision</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4 data-i18n="footer_col2">Business Support</h4>
                <ul>
                  <li><a href="business-support.html">01. Assessment & Development</a></li>
                  <li><a href="business-support.html">02. Business Preparation</a></li>
                  <li><a href="business-support.html">05. Finance & Investment Readiness</a></li>
                  <li><a href="business-support.html">06. Certification & Compliance</a></li>
                  <li><a href="business-support.html#request-form">Submit Support Request →</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4 data-i18n="footer_col3">Contact & Pilot Desk</h4>
                <ul>
                  <li>Ouagadougou, Burkina Faso</li>
                  <li>Email: <a href="mailto:contact@empowerkatiopa.com" style="color:var(--gold-bright);">contact@empowerkatiopa.com</a></li>
                  <li>Web: empowerkatiopa.com</li>
                  <li><a href="admin/login.html">Staff & Reviewer Portal</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© 2026 Empower Katiopa. All Rights Reserved.</span>
              <span>Bilingual B2B Readiness & Trade Discovery Platform (EN / FR)</span>
            </div>
          </div>
        </footer>
        <div class="modal-backdrop" id="enquiryModal">
          <div class="modal-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <h3 id="modalTitle" style="font-size:1.2rem;">Send Verified B2B Enquiry</h3>
              <button type="button" onclick="KatiopaApp.closeEnquiryModal()" style="background:none;border:none;font-size:1.5rem;cursor:pointer;">×</button>
            </div>
            <p id="modalSubtitle" style="font-size:0.88rem;color:var(--text-muted);margin-bottom:18px;">
              Your enquiry is logged and routed by Empower Katiopa's trade desk directly to the verified enterprise.
            </p>
            <form id="buyerEnquiryForm">
              <input type="hidden" id="enqType" value="product">
              <input type="hidden" id="enqTarget" value="">
              <div class="form-grid">
                <div class="form-group">
                  <label>Your Full Name *</label>
                  <input type="text" id="enqName" class="form-control" required>
                </div>
                <div class="form-group">
                  <label>Company / Organization *</label>
                  <input type="text" id="enqCompany" class="form-control" required>
                </div>
                <div class="form-group">
                  <label>Country *</label>
                  <input type="text" id="enqCountry" class="form-control" required placeholder="e.g. France, Burkina Faso, UAE">
                </div>
                <div class="form-group">
                  <label>Business Email *</label>
                  <input type="email" id="enqEmail" class="form-control" required>
                </div>
                <div class="form-group full">
                  <label>Estimated Volume / Investment Scope</label>
                  <input type="text" id="enqVolume" class="form-control" placeholder="e.g. 5 Metric Tons / Initial Sample Order">
                </div>
                <div class="form-group full">
                  <label>Message & Specification Requirements *</label>
                  <textarea id="enqMessage" rows="3" class="form-control" required></textarea>
                </div>
              </div>
              <button type="submit" class="btn-gold" style="width:100%;">Submit Enquiry to Trade Desk</button>
            </form>
          </div>
        </div>
        <button type="button" id="backToTopBtn" class="back-to-top-btn" aria-label="Back to top" title="Back to Top">↑</button>
      `;
    }
  },

  bindGlobalEvents() {
    let megaCloseTimer = null;
    const megaParent = document.querySelector('.has-mega');

    if (megaParent) {
      megaParent.addEventListener('mouseenter', () => {
        if (window.innerWidth > 1080) {
          clearTimeout(megaCloseTimer);
          megaParent.classList.add('is-hovered');
        }
      });

      megaParent.addEventListener('mouseleave', () => {
        if (window.innerWidth > 1080) {
          megaCloseTimer = setTimeout(() => {
            megaParent.classList.remove('is-hovered');
          }, 220);
        }
      });
    }

    document.addEventListener('click', e => {
      if (e.target.matches('.lang-btn')) {
        this.applyLanguage(e.target.dataset.lang);
      }
      if (e.target.id === 'mobileMenuBtn') {
        document.getElementById('mainNav')?.classList.toggle('open');
      }
      const megaTrigger = e.target.closest('.has-mega > .nav-link');
      if (megaTrigger && window.innerWidth <= 1080) {
        e.preventDefault();
        megaTrigger.parentElement.classList.toggle('open');
      }
      if (e.target.closest('#backToTopBtn')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor && anchor.getAttribute('href').length > 1) {
        const targetEl = document.querySelector(anchor.getAttribute('href'));
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    window.addEventListener('scroll', () => {
      const topBtn = document.getElementById('backToTopBtn');
      if (topBtn) {
        topBtn.classList.toggle('visible', window.scrollY > 320);
      }
    }, { passive: true });

    const enqForm = document.getElementById('buyerEnquiryForm');
    if (enqForm) {
      enqForm.addEventListener('submit', async e => {
        e.preventDefault();
        await KatiopaAPI.submitEnquiry({
          enquiry_type: document.getElementById('enqType').value,
          target_name: document.getElementById('enqTarget').value,
          buyer_name: document.getElementById('enqName').value,
          buyer_company: document.getElementById('enqCompany').value,
          buyer_country: document.getElementById('enqCountry').value,
          buyer_email: document.getElementById('enqEmail').value,
          quantity_or_budget: document.getElementById('enqVolume').value,
          message: document.getElementById('enqMessage').value
        });
        alert(this.lang === 'fr'
          ? 'Votre demande a été enregistrée et transmise à l’équipe Empower Katiopa.'
          : 'Your enquiry has been recorded and routed to the Empower Katiopa trade desk.');
        enqForm.reset();
        this.closeEnquiryModal();
      });
    }
  },

  openEnquiryModal(targetName, type = 'product') {
    const modal = document.getElementById('enquiryModal');
    if (!modal) return;
    document.getElementById('enqTarget').value = targetName;
    document.getElementById('enqType').value = type;
    document.getElementById('modalTitle').textContent =
      (this.lang === 'fr' ? 'Demande concernant : ' : 'Enquire About: ') + targetName;
    modal.classList.add('open');
  },

  closeEnquiryModal() {
    document.getElementById('enquiryModal')?.classList.remove('open');
  },

  async routePageInit() {
    const servicesGrid = document.getElementById('sevenServicesGrid');
    if (servicesGrid) {
      servicesGrid.innerHTML = KATIOPA_SERVICE_AREAS.map(s => `
        <div class="service-card">
          <div>
            <div class="service-num">${s.id}</div>
            <span class="card-tag" style="background:rgba(212,175,55,0.16);color:var(--gold-bright);">${s.group}</span>
            <h3>${this.lang === 'fr' ? s.title_fr : s.title_en}</h3>
            <p>${this.lang === 'fr' ? s.desc_fr : s.desc_en}</p>
          </div>
          <a href="business-support.html?need=${s.id}#request-form" class="btn-outline-gold" style="font-size:0.82rem;padding:8px 14px;color:var(--gold-bright);">
            ${this.lang === 'fr' ? 'Sélectionner ce service →' : 'Select Pathway →'}
          </a>
        </div>
      `).join('');
    }

    const featuredMount = document.getElementById('featuredDirectoryMount');
    if (featuredMount) {
      const companies = await KatiopaAPI.getCompanies(false);
      featuredMount.innerHTML = companies.slice(0, 3).map(c => this.renderCompanyProductCard(c)).join('');
    }

    const dirMount = document.getElementById('tradeDirectoryGrid');
    if (dirMount) {
      const companies = await KatiopaAPI.getCompanies(false);
      const urlParams = new URLSearchParams(window.location.search);
      const kwInput = document.getElementById('filterKeyword');
      const secSelect = document.getElementById('filterSector');
      const ctySelect = document.getElementById('filterCountry');
      if (urlParams.get('q') && kwInput && !kwInput.value) kwInput.value = urlParams.get('q');
      if (urlParams.get('sector') && secSelect && !secSelect.value) secSelect.value = urlParams.get('sector');
      if (urlParams.get('country') && ctySelect && !ctySelect.value) ctySelect.value = urlParams.get('country');

      const renderFiltered = () => {
        const kw = (kwInput?.value || '').toLowerCase();
        const sec = secSelect?.value || '';
        const cty = ctySelect?.value || '';
        const filtered = companies.filter(c => {
          const p = c.products?.[0] || {};
          const hay = `${c.name} ${c.sector} ${c.country} ${c.city} ${p.title_en || ''} ${p.title_fr || ''} ${p.specs_en || ''}`.toLowerCase();
          return (!kw || hay.includes(kw)) && (!sec || c.sector === sec) && (!cty || c.country === cty);
        });
        const countEl = document.getElementById('directoryCount');
        if (countEl) countEl.textContent = `${filtered.length} ${this.lang === 'fr' ? 'Entreprises Vérifiées' : 'Verified Enterprises'}`;
        dirMount.innerHTML = filtered.length
          ? filtered.map(c => this.renderCompanyProductCard(c)).join('')
          : `<div class="form-card" style="grid-column:1/-1;text-align:center;">No matching verified suppliers found. Try broadening your filters.</div>`;
      };

      renderFiltered();
      ['filterKeyword', 'filterSector', 'filterCountry'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', renderFiltered);
        document.getElementById(id)?.addEventListener('change', renderFiltered);
      });
    }

    const detailMount = document.getElementById('companyDetailMount');
    if (detailMount) {
      const slug = new URLSearchParams(window.location.search).get('slug');
      const companies = await KatiopaAPI.getCompanies(false);
      const c = companies.find(item => item.slug === slug) || companies[0];
      if (c) {
        const p = c.products?.[0];
        detailMount.innerHTML = `
          <div class="grid-2" style="align-items:start;">
            <div class="form-card">
              <span class="badge-verified">✓ Verified Pilot Enterprise</span>
              <h1 style="font-size:2rem;margin:12px 0 6px;">${c.name}</h1>
              <p style="color:var(--gold-dark);font-weight:700;margin-bottom:16px;">${c.city}, ${c.country} • ${c.sector}</p>
              <p style="margin-bottom:20px;">${this.lang === 'fr' ? c.overview_fr : c.overview_en}</p>
              <div style="background:var(--off-white);padding:18px;border-radius:8px;margin-bottom:20px;">
                <p><strong>Annual Capacity:</strong> ${c.capacity}</p>
                <p><strong>Certifications & Standards:</strong> ${c.certifications}</p>
                <p><strong>Trade Desk Routing:</strong> Moderated via Empower Katiopa</p>
              </div>
              <button type="button" class="btn-gold" onclick="KatiopaApp.openEnquiryModal('${c.name.replace(/'/g, "\\'")}', 'company')">
                Connect With This Supplier
              </button>
            </div>
            ${p ? `
            <div class="card">
              <img src="${p.image}" alt="${p.title_en}" class="card-img" style="height:280px;">
              <div class="card-body">
                <span class="card-tag">${p.category}</span>
                <h2 style="font-size:1.45rem;margin-bottom:10px;">${this.lang === 'fr' ? p.title_fr : p.title_en}</h2>
                <p style="margin-bottom:14px;">${this.lang === 'fr' ? p.specs_fr : p.specs_en}</p>
                <p style="font-size:0.9rem;margin-bottom:18px;"><strong>Packaging:</strong> ${p.packaging}</p>
                <button type="button" class="btn-dark" onclick="KatiopaApp.openEnquiryModal('${(this.lang === 'fr' ? p.title_fr : p.title_en).replace(/'/g, "\\'")}', 'product')">
                  ${this.t('btn_enquire')}
                </button>
              </div>
            </div>` : ''}
          </div>
        `;
      }
    }

    const supportForm = document.getElementById('businessSupportForm');
    if (supportForm && !supportForm.dataset.bound) {
      supportForm.dataset.bound = '1';
      const preNeed = new URLSearchParams(window.location.search).get('need');
      if (preNeed) {
        const cb = supportForm.querySelector(`input[value^="${preNeed}."]`);
        if (cb) cb.checked = true;
      }
      supportForm.addEventListener('submit', async e => {
        e.preventDefault();
        const checked = Array.from(supportForm.querySelectorAll('input[name="needs"]:checked')).map(i => i.value);
        if (!checked.length) {
          alert('Please select at least one of the 7 Business Support service areas.');
          return;
        }
        await KatiopaAPI.submitSupportRequest({
          company_name: document.getElementById('supCompany').value,
          country: document.getElementById('supCountry').value,
          sector: document.getElementById('supSector').value,
          service_areas: checked,
          contact_name: document.getElementById('supContact').value,
          contact_email: document.getElementById('supEmail').value,
          contact_phone: document.getElementById('supPhone').value,
          message: document.getElementById('supMessage').value
        });
        document.getElementById('supportSuccessBanner').style.display = 'block';
        supportForm.reset();
      });
    }

    const supplierForm = document.getElementById('supplierOnboardingForm');
    if (supplierForm && !supplierForm.dataset.bound) {
      supplierForm.dataset.bound = '1';
      supplierForm.addEventListener('submit', async e => {
        e.preventDefault();
        await KatiopaAPI.submitSupplierApplication({
          company_name: document.getElementById('appCompany').value,
          country: document.getElementById('appCountry').value,
          sector: document.getElementById('appSector').value,
          products_summary: document.getElementById('appProducts').value,
          capacity: document.getElementById('appCapacity').value,
          contact_name: document.getElementById('appContact').value,
          contact_email: document.getElementById('appEmail').value,
          contact_phone: document.getElementById('appPhone').value
        });
        document.getElementById('supplierSuccessBanner').style.display = 'block';
        supplierForm.reset();
      });
    }
  },

  renderCompanyProductCard(c) {
    const p = c.products?.[0] || {};
    const prodTitle = this.lang === 'fr' ? (p.title_fr || c.name) : (p.title_en || c.name);
    const prodSpecs = this.lang === 'fr' ? (p.specs_fr || c.overview_fr) : (p.specs_en || c.overview_en);
    return `
      <article class="card">
        <img src="${p.image || c.logo}" alt="${prodTitle}" class="card-img">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="card-tag" style="margin:0;">${c.sector}</span>
            <span class="badge-verified">✓ Verified</span>
          </div>
          <h3 style="font-size:1.12rem;margin-bottom:6px;">${prodTitle}</h3>
          <p style="font-size:0.83rem;font-weight:700;color:var(--gold-dark);margin-bottom:10px;">${c.name} • ${c.country}</p>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:16px;flex:1;">${prodSpecs}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a href="company-profile.html?slug=${c.slug}" class="btn-outline-gold" style="flex:1;padding:9px 12px;font-size:0.8rem;">
              ${this.t('btn_view_profile')}
            </a>
            <button type="button" class="btn-gold" style="flex:1;padding:9px 12px;font-size:0.8rem;"
              onclick="KatiopaApp.openEnquiryModal('${prodTitle.replace(/'/g, "\\'")}', 'product')">
              ${this.t('btn_enquire')}
            </button>
          </div>
        </div>
      </article>
    `;
  }
};

document.addEventListener('DOMContentLoaded', () => KatiopaApp.init());