const KatiopaAPI = {
  STORAGE_KEYS: {
    COMPANIES: 'ek_pilot_companies_v1',
    SUPPORT: 'ek_pilot_support_v1',
    ENQUIRIES: 'ek_pilot_enquiries_v1',
    SUPPLIERS: 'ek_pilot_suppliers_v1'
  },

  init() {
    if (!localStorage.getItem(this.STORAGE_KEYS.COMPANIES)) {
      localStorage.setItem(this.STORAGE_KEYS.COMPANIES, JSON.stringify(KATIOPA_SEED_COMPANIES));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.SUPPORT)) {
      localStorage.setItem(this.STORAGE_KEYS.SUPPORT, JSON.stringify([
        {
          id: 501,
          company_name: "Coopérative Karité Houet",
          country: "Burkina Faso",
          sector: "Agro-Processing",
          service_areas: ["02. Business Preparation", "06. Certification, Labelling & Compliance"],
          contact_name: "Aminata Traoré",
          contact_email: "atraore@karitehouet.bf",
          contact_phone: "+226 70 11 22 33",
          message: "Need assistance preparing ECOCERT renewal dossier and English product specification sheets.",
          status: "under_review",
          created_at: "2026-11-18"
        }
      ]));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.ENQUIRIES)) {
      localStorage.setItem(this.STORAGE_KEYS.ENQUIRIES, JSON.stringify([
        {
          id: 801,
          enquiry_type: "product",
          target_name: "Organic Dried Mango Slices (Amélie Variety)",
          buyer_name: "Jean-Marc Laurent",
          buyer_company: "EuroTropics Distribution SAS",
          buyer_country: "France",
          buyer_email: "jm.laurent@eurotropics.fr",
          quantity_or_budget: "12 Metric Tons Q1 2027",
          message: "Requesting CIF Marseille quotation, lab specs, and sample availability.",
          status: "new",
          created_at: "2026-11-20"
        }
      ]));
    }
    if (!localStorage.getItem(this.STORAGE_KEYS.SUPPLIERS)) {
      localStorage.setItem(this.STORAGE_KEYS.SUPPLIERS, JSON.stringify([]));
    }
  },

  async tryPhpEndpoint(endpoint, options = {}) {
    try {
      const res = await fetch(`api/${endpoint}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options
      });
      if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
        return await res.json();
      }
    } catch (_) {
      // Static/Vercel environment fallback
    }
    return null;
  },

  async getCompanies(includeUnpublished = false) {
    this.init();
    const remote = await this.tryPhpEndpoint('companies.php');
    const list = remote?.data || JSON.parse(localStorage.getItem(this.STORAGE_KEYS.COMPANIES) || '[]');
    return includeUnpublished ? list : list.filter(c => c.status === 'published');
  },

  async addCompany(companyObj) {
    this.init();
    const remote = await this.tryPhpEndpoint('companies.php', {
      method: 'POST',
      body: JSON.stringify(companyObj)
    });
    if (remote?.success) return remote;
    const list = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.COMPANIES) || '[]');
    companyObj.id = Date.now();
    companyObj.slug = companyObj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    list.unshift(companyObj);
    localStorage.setItem(this.STORAGE_KEYS.COMPANIES, JSON.stringify(list));
    return { success: true, data: companyObj };
  },

  async updateCompanyStatus(id, status) {
    this.init();
    const list = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.COMPANIES) || '[]');
    const idx = list.findIndex(c => String(c.id) === String(id));
    if (idx > -1) {
      list[idx].status = status;
      localStorage.setItem(this.STORAGE_KEYS.COMPANIES, JSON.stringify(list));
    }
    return { success: true };
  },

  async submitSupportRequest(payload) {
    this.init();
    const remote = await this.tryPhpEndpoint('support-requests.php', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (remote?.success) return remote;
    const list = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SUPPORT) || '[]');
    payload.id = Date.now();
    payload.status = 'submitted';
    payload.created_at = new Date().toISOString().slice(0, 10);
    list.unshift(payload);
    localStorage.setItem(this.STORAGE_KEYS.SUPPORT, JSON.stringify(list));
    return { success: true, id: payload.id };
  },

  async getSupportRequests() {
    this.init();
    const remote = await this.tryPhpEndpoint('support-requests.php');
    return remote?.data || JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SUPPORT) || '[]');
  },

  async updateSupportStatus(id, status) {
    this.init();
    const list = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SUPPORT) || '[]');
    const idx = list.findIndex(r => String(r.id) === String(id));
    if (idx > -1) {
      list[idx].status = status;
      localStorage.setItem(this.STORAGE_KEYS.SUPPORT, JSON.stringify(list));
    }
    return { success: true };
  },

  async submitEnquiry(payload) {
    this.init();
    const remote = await this.tryPhpEndpoint('enquiries.php', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (remote?.success) return remote;
    const list = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ENQUIRIES) || '[]');
    payload.id = Date.now();
    payload.status = 'new';
    payload.created_at = new Date().toISOString().slice(0, 10);
    list.unshift(payload);
    localStorage.setItem(this.STORAGE_KEYS.ENQUIRIES, JSON.stringify(list));
    return { success: true, id: payload.id };
  },

  async getEnquiries() {
    this.init();
    const remote = await this.tryPhpEndpoint('enquiries.php');
    return remote?.data || JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ENQUIRIES) || '[]');
  },

  async submitSupplierApplication(payload) {
    this.init();
    const remote = await this.tryPhpEndpoint('suppliers.php', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (remote?.success) return remote;
    const list = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SUPPLIERS) || '[]');
    payload.id = Date.now();
    payload.status = 'submitted';
    payload.created_at = new Date().toISOString().slice(0, 10);
    list.unshift(payload);
    localStorage.setItem(this.STORAGE_KEYS.SUPPLIERS, JSON.stringify(list));
    return { success: true, id: payload.id };
  },

  async getSupplierApplications() {
    this.init();
    const remote = await this.tryPhpEndpoint('suppliers.php');
    return remote?.data || JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SUPPLIERS) || '[]');
  }
};