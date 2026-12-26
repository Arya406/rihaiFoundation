// Seva Sathi suggestion for the team panel. It only SUGGESTS; a team member still presses Save.
// Rules: same district (and state, when both are known); fewest open matters first; equal load -> longest without a new matter.
(function (root) {
  var MAX_OPEN = 5;
  function norm(x) { return String(x || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function sameDistrict(v, c) {
    if (!norm(c.district) || norm(v.district) !== norm(c.district)) return false;
    return !norm(v.state) || !norm(c.state) || norm(v.state) === norm(c.state);
  }
  function loads(cases) {
    var m = {};
    (cases || []).forEach(function (c) {
      if (!c.volunteerId) return;
      var o = m[c.volunteerId] || (m[c.volunteerId] = { open: 0, last: '' });
      if (c.status !== 'Closed') o.open++;
      if (String(c.created || '') > o.last) o.last = String(c.created || '');
    });
    return m;
  }
  function suggest(c, volunteers, cases, max) {
    var limit = max || MAX_OPEN, l = loads(cases);
    function info(v) { return l[v.id] || { open: 0, last: '' }; }
    var free = (volunteers || []).filter(function (v) { return v.id && v.approved !== false && v.suspended !== true &&
      (!v.availability || v.availability === 'free') && sameDistrict(v, c) && info(v).open < limit; });
    free.sort(function (a, b) {
      return info(a).open - info(b).open || info(a).last.localeCompare(info(b).last) || String(a.id).localeCompare(String(b.id));
    });
    return free.length ? { volunteer: free[0], open: info(free[0]).open } : null;
  }
  // How many area supervisors a district needs, per the V3.0 table.
  function supervisors(n) { return n <= 10 ? 0 : Math.ceil(n / 20); }
  var api = { suggest: suggest, supervisors: supervisors, loads: loads, MAX_OPEN: MAX_OPEN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RFAssign = api;
})(this);
