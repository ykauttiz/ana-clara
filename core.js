/* Shared, dependency-free primitives for Entre páginas. */
(function (root) {
  "use strict";
  function read(key, fallback, storage) {
    try {
      const raw = (storage || root.localStorage).getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  }
  function write(key, value, storage) {
    try { (storage || root.localStorage).setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
  function remove(key, storage) {
    try { (storage || root.localStorage).removeItem(key); return true; }
    catch { return false; }
  }
  function validIds(values, count) {
    return Array.isArray(values) ? [...new Set(values.filter(n => Number.isInteger(n) && n >= 0 && n < count))] : [];
  }
  function normalize(value) {
    return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function nextIndex(current, count, random = Math.random) {
    if (!Number.isInteger(count) || count < 2) throw new RangeError("count must be >= 2");
    return (current + 1 + Math.min(count - 2, Math.max(0, Math.floor(random() * (count - 1))))) % count;
  }
  function gridMove(position, delta, width, height, blocks = []) {
    if (![-width, -1, 1, width].includes(delta)) return position;
    const next = position + delta;
    if (next < 0 || next >= width * height || (Math.abs(delta) === 1 && Math.floor(next / width) !== Math.floor(position / width)) || blocks.includes(next)) return position;
    return next;
  }
  function adjacent(a, b, width) {
    return Math.abs(a % width - b % width) + Math.abs(Math.floor(a / width) - Math.floor(b / width)) === 1;
  }
  function atlasQuality(mode, width, ratio = 1) {
    return { particles: mode === "low" ? 24 : mode === "high" ? 110 : width < 450 ? 45 : 80, dpr: Math.min(Math.max(1, ratio), mode === "low" ? 1 : 2) };
  }
  const api = Object.freeze({read, write, remove, validIds, normalize, nextIndex, gridMove, adjacent, atlasQuality});
  root.ObservatoryCore = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
