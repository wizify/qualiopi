/* ── Qualiopi Tracking — localStorage persistence ── */

const STORAGE_KEY = 'qualiopi_tracking';
const STORAGE_VERSION = 1;

const Storage = {
  _default() {
    return {
      version: STORAGE_VERSION,
      lastUpdated: new Date().toISOString(),
      profile: { certifiant: false, formateursExternes: false },
      indicators: {}
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this._default();
      const data = JSON.parse(raw);
      if (data.version !== STORAGE_VERSION) return this._default();
      return data;
    } catch {
      return this._default();
    }
  },

  save(data) {
    data.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  getIndicator(id) {
    const data = this.load();
    return data.indicators[id] || {
      status: 'non_demarre',
      notes: '',
      lastUpdated: null,
      preuves: {}
    };
  },

  updateIndicatorStatus(id, status) {
    const data = this.load();
    if (!data.indicators[id]) {
      data.indicators[id] = { status, notes: '', lastUpdated: null, preuves: {} };
    }
    data.indicators[id].status = status;
    data.indicators[id].lastUpdated = new Date().toISOString();
    this.save(data);
  },

  togglePreuve(indicatorId, preuveId) {
    const data = this.load();
    if (!data.indicators[indicatorId]) {
      data.indicators[indicatorId] = { status: 'non_demarre', notes: '', lastUpdated: null, preuves: {} };
    }
    const current = data.indicators[indicatorId].preuves[preuveId] || false;
    data.indicators[indicatorId].preuves[preuveId] = !current;
    data.indicators[indicatorId].lastUpdated = new Date().toISOString();
    this.save(data);
    return !current;
  },

  updateNotes(indicatorId, text) {
    const data = this.load();
    if (!data.indicators[indicatorId]) {
      data.indicators[indicatorId] = { status: 'non_demarre', notes: '', lastUpdated: null, preuves: {} };
    }
    data.indicators[indicatorId].notes = text;
    data.indicators[indicatorId].lastUpdated = new Date().toISOString();
    this.save(data);
  },

  getProfile() {
    return this.load().profile;
  },

  updateProfile(profile) {
    const data = this.load();
    data.profile = { ...data.profile, ...profile };
    this.save(data);
  },

  exportData() {
    const data = this.load();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qualiopi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.version !== STORAGE_VERSION) {
            reject(new Error('Version incompatible'));
            return;
          }
          this.save(data);
          resolve(data);
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsText(file);
    });
  },

  reset() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
