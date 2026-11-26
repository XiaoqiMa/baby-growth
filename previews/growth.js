(function (root) {
  'use strict';
  const STORAGE_KEY = 'jiabao-growth-data-v2';
  const PROFILE = Object.freeze({ name: '家宝', sex: 'male', birthDate: '2025-12-26' });
  let lms = null;
  const ready = fetch('growth-lms.json').then(r => {
    if (!r.ok) throw new Error('生长参考数据加载失败');
    return r.json();
  }).then(data => {
    lms = data;
    root.dispatchEvent(new CustomEvent('who-ready'));
    return data;
  });

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        profile: { ...PROFILE, ...(saved.profile || {}), sex: 'male', birthDate: PROFILE.birthDate },
        measurements: Array.isArray(saved.measurements) ? saved.measurements : [],
        records: Array.isArray(saved.records) ? saved.records : [],
        vaccinations: Array.isArray(saved.vaccinations) ? saved.vaccinations : [],
        tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
        checks: Array.isArray(saved.checks) ? saved.checks : [],
      };
    } catch (_) {
      return { profile: { ...PROFILE }, measurements: [], records: [], vaccinations: [], tasks: [], checks: [] };
    }
  }
  function save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  function addMeasurement(value) {
    const state = load();
    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      date: value.date,
      weight: Number(value.weight),
      height: Number(value.height),
      head: value.head ? Number(value.head) : null,
      posture: value.posture,
      createdAt: new Date().toISOString(),
    };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !(item.weight > 0) || !(item.height > 0)) {
      throw new Error('请填写有效日期、体重和身长/身高');
    }
    if (item.date < PROFILE.birthDate) throw new Error('测量日期不能早于出生日期');
    state.measurements.push(item);
    save(state);
    return item;
  }
  function addRecord(value) {
    const state = load();
    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      type: value.type,
      date: value.date,
      value: value.value.trim(),
      note: value.note.trim(),
      createdAt: new Date().toISOString(),
    };
    if (!item.date || !item.value) throw new Error('请填写日期和记录内容');
    state.records.push(item);
    save(state);
    return item;
  }
  function removeRecord(id, kind) {
    const state = load();
    const key = kind === 'measurement' ? 'measurements' : 'records';
    state[key] = state[key].filter(item => item.id !== id);
    save(state);
  }
  function setVaccination(id, status, date) {
    const state = load();
    const current = state.vaccinations.find(item => item.id === id);
    const next = { id, status, date: date || '', updatedAt: new Date().toISOString() };
    state.vaccinations = current
      ? state.vaccinations.map(item => item.id === id ? next : item)
      : [...state.vaccinations, next];
    save(state);
    return next;
  }
  function addTask(title, dueDate = '') {
    const state = load();
    if (!state.tasks.some(item => item.title === title && !item.done)) {
      state.tasks.push({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), title, dueDate, done: false });
      save(state);
    }
    return load().tasks;
  }
  function toggleTask(id) {
    const state = load();
    state.tasks = state.tasks.map(item => item.id === id ? { ...item, done: !item.done } : item);
    save(state);
    return state.tasks;
  }
  function toggleCheck(id) {
    const state = load();
    state.checks = state.checks.includes(id) ? state.checks.filter(x => x !== id) : [...state.checks, id];
    save(state);
    return state.checks;
  }
  function exportData() {
    return JSON.stringify({ ...load(), exportedAt: new Date().toISOString() }, null, 2);
  }

  function ageOn(date, birthDate = PROFILE.birthDate) {
    const start = new Date(birthDate + 'T00:00:00');
    const end = new Date(date + 'T00:00:00');
    const days = (end - start) / 86400000;
    const months = days / 30.4375;
    const whole = Math.max(0, Math.floor(months));
    return { days, months, whole, label: formatAge(months) };
  }
  function formatAge(months) {
    if (months < 12) return `${Math.floor(months)}个月${Math.floor((months % 1) * 30.4375)}天`;
    const years = Math.floor(months / 12);
    const rest = Math.floor(months % 12);
    return rest ? `${years}岁${rest}个月` : `${years}岁`;
  }
  function normalCdf(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const probability = 1 - d * t * (1.330274429 * t ** 4 - 1.821255978 * t ** 3 + 1.781477937 * t ** 2 - 0.356563782 * t + 0.319381530);
    return z >= 0 ? probability : 1 - probability;
  }
  function interpolateRow(age) {
    if (!lms || age < 0 || age > 83) return null;
    const rows = lms.rows;
    const low = Math.floor(age);
    const high = Math.min(84, Math.ceil(age));
    const a = rows[low], b = rows[high] || rows[low];
    const ratio = age - low;
    const mix = values => values.map((v, i) => v + ((b.values || b.height)[i] - v) * ratio);
    const metric = name => ({
      L: a[name][0] + (b[name][0] - a[name][0]) * ratio,
      M: a[name][1] + (b[name][1] - a[name][1]) * ratio,
      S: a[name][2] + (b[name][2] - a[name][2]) * ratio,
    });
    return { age, height: metric('height'), weight: metric('weight'), bmi: metric('bmi') };
  }
  function zScore(value, params) {
    const { L, M, S } = params;
    return L === 0 ? Math.log(value / M) / S : (((value / M) ** L) - 1) / (L * S);
  }
  function measure(value) {
    const age = ageOn(value.date);
    const ref = interpolateRow(age.months);
    if (!ref) return { age, unavailable: true };
    const bmi = value.weight / ((value.height / 100) ** 2);
    const result = metric => {
      const z = Math.max(-3.5, Math.min(3.5, zScore(metric.value, metric.params)));
      return { value: metric.value, z, percentile: normalCdf(z) * 100 };
    };
    return {
      age,
      unavailable: false,
      weight: result({ value: value.weight, params: ref.weight }),
      height: result({ value: value.height, params: ref.height }),
      bmi: result({ value: bmi, params: ref.bmi }),
      standard: age.months <= 60 ? 'WHO 2006' : 'WHO 2007',
    };
  }
  function percentileAt(ageMonths, metric, z) {
    const ref = interpolateRow(ageMonths);
    if (!ref) return null;
    const { L, M, S } = ref[metric];
    if (L === 0) return M * Math.exp(S * z);
    return M * ((1 + L * S * z) ** (1 / L));
  }
  root.JIABAO = { PROFILE, load, save, addMeasurement, addRecord, removeRecord, setVaccination, addTask, toggleTask, toggleCheck, exportData, ageOn, formatAge, measure, percentileAt, ready };
})(window);
