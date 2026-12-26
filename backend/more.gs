/* Second set of team features (NOT DEPLOYED). Reached through xHandle in extra.gs. */
var M_HEAD = {
  XTask: ['id','caseId','userId','district','state','status','note','by','created'],
  XNote: ['id','userId','text','read','created'],
  XAck: ['id','userId','msgId','created'],
  XLeave: ['id','userId','name','district','state','from','to','reason','status','created'],
  XAttend: ['id','userId','name','district','state','date','what','verifiedBy','created'],
  XKit: ['id','userId','name','district','state','item','status','updated'],
  XProgram: ['id','college','course','year','days','testEvery','passMark','updated'],
  XIntern: ['id','userId','name','programId','joined','attended','tests','certificate','updated'],
  XImport: ['id','phone','name','district','state','source','created']
};
var TASK = ['assigned','accepted','declined','contacted','not_reached','follow_up','visit_planned','visit_done','docs_received','review','help','closed','reopened'];
var KIT_ITEMS = ['T-shirt','ID card','Lanyard','Pen','Diary','Cap','Training material'];
var KIT_STATE = ['requested','approved','dispatched','received','replaced','returned'];
var LEADERS = ['district','zone','state'];
/* Duty time is 9:00 to 21:00 India time; only that time counts towards a delay. */
function dutyMinutes(from, to) {
  var IST = 330 * 60000, a = Date.parse(from) + IST, b = Date.parse(to) + IST, DAY = 864e5, sum = 0;
  for (var d = Math.floor(a / DAY) * DAY; d < b; d += DAY) sum += Math.max(0, Math.min(b, d + 21 * 36e5) - Math.max(a, d + 9 * 36e5));
  return Math.floor(sum / 60000);
}
/* Who should be looking at a task nobody has accepted or contacted. */
function escalation(status, minutes) {
  if (status === 'assigned') return minutes >= 2880 ? 'national' : minutes >= 1440 ? 'state' : minutes >= 360 ? 'zone' : minutes >= 120 ? 'district' : minutes >= 15 ? 'supervisor' : '';
  if (status === 'declined') return 'supervisor';
  if (status === 'accepted') return minutes >= 2880 ? 'national' : minutes >= 1440 ? 'state' : minutes >= 360 ? 'zone' : minutes >= 120 ? 'district' : '';
  return '';
}
/* Internship: a test after every `testEvery` training days, except on the last day. */
function testDays(days, every) { var out = []; for (var d = every; d < days; d += every) out.push(d); return out; }

function mHandle(body, me, db, now, h) {
  var a = body.action, no = h.no, low = h.low, clean = h.clean, post = h.post;
  var date = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s); };
  var leader = me.admin || !!(post && LEADERS.indexOf(post.post) >= 0);
  var mine = function (r) { return r.userId === me.id; };
  var find = function (sheet, id) { return db.rows(sheet).filter(function (r) { return r.id === id; })[0]; };
  function note(userId, text) { db.add('XNote', {id: h.uid(), userId: userId, text: text, read: '', created: now}); }
  function latest(rows) { var m = {}; rows.forEach(function (r) { m[r.caseId] = r; }); return Object.keys(m).map(function (k) { return m[k]; }); }

  /* ---- assignments ---- */
  if (a === 'xAssigned') {
    if (!me.admin) return no();
    if (!body.caseId || !body.userId) return no('bad');
    db.add('XTask', {id: h.uid(), caseId: body.caseId, userId: body.userId, district: clean(body.district, 60), state: clean(body.state, 60), status: 'assigned', note: '', by: me.id, created: now});
    note(body.userId, 'आपको नया काम मिला है: ' + body.caseId); h.log('assigned', body.caseId); return {ok: true};
  }
  if (a === 'xTasks') {
    return {ok: true, tasks: latest(db.rows('XTask')).filter(function (r) { return mine(r) || (h.lead && h.inScope(r)); }).map(function (r) {
      var mins = dutyMinutes(r.created, now);
      return {caseId: r.caseId, district: r.district, status: r.status, note: r.note, mine: mine(r), level: escalation(r.status, mins)};
    })};
  }
  if (a === 'xTaskSet') {
    var cur = latest(db.rows('XTask')).filter(function (r) { return r.caseId === body.caseId; })[0];
    if (!cur || !(mine(cur) || (h.lead && h.inScope(cur)))) return no();
    if (TASK.indexOf(body.status) < 0 || body.status === 'assigned') return no('bad');
    var why = clean(body.note, 300);
    if (h.hasNumber(why) || (body.status === 'declined' && !why)) return no(why ? 'number' : 'bad');
    db.add('XTask', {id: h.uid(), caseId: cur.caseId, userId: cur.userId, district: cur.district, state: cur.state, status: body.status, note: why, by: me.id, created: now});
    return {ok: true};
  }
  /* ---- notification inbox ---- */
  if (a === 'xInbox') return {ok: true, items: db.rows('XNote').filter(mine).slice(-50).reverse().map(function (r) { return {id: r.id, text: r.text, read: !!r.read, created: r.created}; })};
  if (a === 'xRead') { var n = find('XNote', body.id); if (!n || !mine(n)) return no(); db.update('XNote', n.id, {read: now}); return {ok: true}; }
  /* ---- announcements ---- */
  if (a === 'xAnnounce') {
    var lv = body.level, text = clean(body.text);
    var may = me.admin || (post && post.post === 'state' && (lv === 'state' || lv === 'district')) || (post && (post.post === 'district' || post.post === 'zone') && lv === 'district');
    if (!may) return no();
    if (['national', 'state', 'district'].indexOf(lv) < 0 || !text) return no('bad');
    if (h.hasNumber(text)) return no('number');
    db.add('XMsg', {id: h.uid(), district: me.district, state: me.state, userId: me.id, name: me.name, text: text, level: lv, created: now});
    h.log('announce_' + lv, ''); return {ok: true};
  }
  if (a === 'xAck') {
    if (!find('XMsg', body.id)) return no('bad');
    if (!db.rows('XAck').some(function (r) { return mine(r) && r.msgId === body.id; })) db.add('XAck', {id: h.uid(), userId: me.id, msgId: body.id, created: now});
    return {ok: true};
  }
  /* ---- leave and attendance ---- */
  if (a === 'xLeaveAdd') {
    var r1 = clean(body.reason, 200);
    if (!date(body.from) || !date(body.to) || body.to < body.from || h.hasNumber(r1)) return no('bad');
    db.add('XLeave', {id: h.uid(), userId: me.id, name: me.name, district: me.district, state: me.state, from: body.from, to: body.to, reason: r1, status: 'pending', created: now}); return {ok: true};
  }
  var over = function (r) { return !mine(r) && h.lead && h.inScope(r); };
  if (a === 'xLeaves') return {ok: true, items: db.rows('XLeave').filter(function (r) { return mine(r) || over(r); }).slice(-100).reverse().map(function (r) { return {id: r.id, name: r.name, from: r.from, to: r.to, reason: r.reason, status: r.status, canDecide: r.status === 'pending' && over(r)}; })};
  if (a === 'xLeaveDecide') {
    var l = find('XLeave', body.id); if (!l || l.status !== 'pending' || !over(l)) return no();
    if (['approved', 'rejected'].indexOf(body.status) < 0) return no('bad');
    db.update('XLeave', l.id, {status: body.status}); note(l.userId, 'छुट्टी का आवेदन: ' + (body.status === 'approved' ? 'मंज़ूर' : 'नामंज़ूर')); h.log('leave_' + body.status, l.id); return {ok: true};
  }
  if (a === 'xAttendAdd') {
    var what = clean(body.what, 100); if (!date(body.date) || !what) return no('bad');
    if (db.rows('XAttend').some(function (r) { return mine(r) && r.date === body.date && r.what === what; })) return {ok: true};
    db.add('XAttend', {id: h.uid(), userId: me.id, name: me.name, district: me.district, state: me.state, date: body.date, what: what, verifiedBy: '', created: now}); return {ok: true};
  }
  if (a === 'xAttends') return {ok: true, items: db.rows('XAttend').filter(function (r) { return mine(r) || over(r); }).slice(-100).reverse().map(function (r) { return {id: r.id, name: r.name, date: r.date, what: r.what, verified: !!r.verifiedBy, canVerify: !r.verifiedBy && over(r)}; })};
  if (a === 'xAttendVerify') { var t = find('XAttend', body.id); if (!t || !over(t)) return no(); db.update('XAttend', t.id, {verifiedBy: me.id}); return {ok: true}; }
  /* ---- kit ---- */
  if (a === 'xKitAsk') {
    if (KIT_ITEMS.indexOf(body.item) < 0) return no('bad');
    if (db.rows('XKit').some(function (r) { return mine(r) && r.item === body.item && r.status !== 'returned'; })) return no('already');
    db.add('XKit', {id: h.uid(), userId: me.id, name: me.name, district: me.district, state: me.state, item: body.item, status: 'requested', updated: now}); return {ok: true};
  }
  if (a === 'xKits') return {ok: true, items: db.rows('XKit').filter(function (r) { return mine(r) || (leader && h.inScope(r)); }).slice(-100).reverse().map(function (r) { return {id: r.id, name: r.name, item: r.item, status: r.status, canSet: leader && h.inScope(r)}; })};
  if (a === 'xKitSet') { var k = find('XKit', body.id); if (!k || !leader || !h.inScope(k)) return no(); if (KIT_STATE.indexOf(body.status) < 0) return no('bad'); db.update('XKit', k.id, {status: body.status, updated: now}); h.log('kit_' + body.status, k.id); return {ok: true}; }
  /* ---- college-wise internship ---- */
  if (a === 'xProgramSave') {
    if (!me.admin) return no();
    var days = +body.days, every = +body.testEvery || 8, pass = +body.passMark || 60, college = clean(body.college, 120), course = clean(body.course, 60);
    if (!college || !course || days !== 25 || !Number.isInteger(every) || every < 1 || every >= days || !(pass >= 1 && pass <= 100)) return no('bad');
    db.add('XProgram', {id: h.uid(), college: college, course: course, year: clean(body.year, 30), days: days, testEvery: every, passMark: pass, updated: now}); h.log('program', college); return {ok: true};
  }
  var program = function (p) { return {id: p.id, college: p.college, course: p.course, year: p.year, days: +p.days, passMark: +p.passMark, tests: testDays(+p.days, +p.testEvery)}; };
  if (a === 'xPrograms') return {ok: true, items: db.rows('XProgram').map(program)};
  function intern(r) {
    var p = find('XProgram', r.programId); if (!p) return null; p = program(p);
    var att = String(r.attended || '').split(',').filter(Boolean), marks = JSON.parse(r.tests || '{}');
    var eligible = att.length >= p.days && p.tests.every(function (d) { return marks[d] >= p.passMark; });
    return {id: r.id, name: r.name, college: p.college, course: p.course, days: p.days, attended: att.length, tests: p.tests, marks: marks, eligible: eligible, certificate: r.certificate || '', canMark: !!me.admin};
  }
  if (a === 'xInternJoin') {
    if (!find('XProgram', body.programId)) return no('bad');
    if (db.rows('XIntern').some(mine)) return no('already');
    db.add('XIntern', {id: h.uid(), userId: me.id, name: me.name, programId: body.programId, joined: now, attended: '', tests: '{}', certificate: '', updated: now}); return {ok: true};
  }
  if (a === 'xInterns') return {ok: true, items: db.rows('XIntern').filter(function (r) { return me.admin || mine(r); }).map(intern).filter(Boolean)};
  if (a === 'xInternDay') { /* one day per calendar date */
    var i = db.rows('XIntern').filter(mine)[0]; if (!i) return no('bad');
    var list = String(i.attended || '').split(',').filter(Boolean), today = new Date(Date.parse(now) + 330 * 60000).toISOString().slice(0, 10);
    var curriculum = find('XProgram', i.programId);
    if (!curriculum) return no('bad');
    if (list.indexOf(today) >= 0 || list.length >= +curriculum.days) return {ok:true};
    list.push(today);
    db.update('XIntern', i.id, {attended: list.join(','), updated: now}); return {ok: true};
  }
  if (a === 'xInternMark' || a === 'xInternCert') {
    if (!me.admin) return no();
    var row = find('XIntern', body.id); if (!row) return no('bad');
    var view = intern(row); if (!view) return no('bad');
    if (a === 'xInternMark') {
      var day = +body.day, mark = +body.mark; if (day > view.attended || view.tests.indexOf(day) < 0 || !(mark >= 0 && mark <= 100)) return no('bad');
      view.marks[day] = mark; db.update('XIntern', row.id, {tests: JSON.stringify(view.marks), updated: now}); h.log('intern_mark', row.id); return {ok: true};
    }
    if (!view.eligible) return no('not_eligible');
    var code = 'RF-INT-' + h.uid().slice(-10); db.update('XIntern', row.id, {certificate: code, updated: now}); note(row.userId, 'आपका प्रमाणपत्र तैयार है: ' + code); h.log('certificate', row.id); return {ok: true};
  }
  /* ---- old data: check first, then copy into a staging sheet. Live sheets are never touched. ---- */
  if (a === 'xImport') {
    if (!me.admin) return no();
    var rows = body.rows; if (!Array.isArray(rows) || rows.length > 2000) return no('bad');
    var have = {}; db.rows('XImport').forEach(function (r) { have[r.phone] = 1; });
    var rep = {total: rows.length, fresh: 0, duplicate: 0, failed: []}, seen = {};
    rows.forEach(function (r, i) {
      var phone = String(r.phone || '').replace(/\D/g, '').slice(-10), name = clean(r.name, 100);
      if (phone.length !== 10 || !name) { rep.failed.push(i + 2); return; }
      if (have[phone] || seen[phone]) { rep.duplicate++; return; }
      seen[phone] = 1; rep.fresh++;
      if (body.apply === true) db.add('XImport', {id: h.uid(), phone: phone, name: name, district: clean(r.district, 60), state: clean(r.state, 60), source: clean(body.source, 60), created: now});
    });
    if (body.apply === true) h.log('import:' + rep.fresh, clean(body.source, 60));
    return {ok: true, applied: body.apply === true, report: rep};
  }
  /* ---- counts for my area ---- */
  if (a === 'xReport') {
    if (!me.admin && !post) return no();
    var all = function (s) { return db.rows(s).filter(h.inScope); };
    var st = all('XStatus'), tk = latest(db.rows('XTask')).filter(h.inScope);
    return {ok: true, rows: [
      ['सेवा साथी', st.length], ['खाली', st.filter(function (r) { return (r.availability || 'free') === 'free'; }).length],
      ['प्रशिक्षण पूरा', st.filter(function (r) { return +r.done >= 20; }).length],
      ['सौंपे गए काम', tk.length], ['बंद काम', tk.filter(function (r) { return r.status === 'closed'; }).length],
      ['देरी वाले काम', tk.filter(function (r) { return escalation(r.status, dutyMinutes(r.created, now)); }).length],
      ['बाकी ख़र्च', all('XExpense').filter(function (r) { return r.status === 'pending'; }).length],
      ['बाकी छुट्टी', all('XLeave').filter(function (r) { return r.status === 'pending'; }).length],
      ['कैंप', all('XCamp').length]
    ]};
  }
  return no('unknown');
}
if (typeof module !== 'undefined') module.exports = {mHandle: mHandle, M_HEAD: M_HEAD, dutyMinutes: dutyMinutes, escalation: escalation, testDays: testDays};
