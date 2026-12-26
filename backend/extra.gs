/* Team features for the Rihai app (NOT DEPLOYED). Sign-in stays with the existing backend:
   it identifies the member and then calls xHandle(body, me, db).
   me = {id,name,role,admin,approved,district,state}. No phone, address, Aadhaar or bank data is stored here. */
var X_HEAD = {
  XPosts: ['id','userId','post','area','updated'],
  XStatus: ['id','userId','name','district','state','availability','done','score','total','updated','lastLesson'],
  XMsg: ['id','district','state','userId','name','text','created','level'],
  XExpense: ['id','userId','name','district','state','date','amount','purpose','status','by','created'],
  XCamp: ['id','district','state','date','place','note','by','created'],
  XGrievance: ['id','userId','name','district','text','status','reply','created'],
  XAudit: ['id','userId','action','target','created']
};
var X_POSTS = ['', 'supervisor', 'district', 'zone', 'state'];

function xHandle(body, me, db, now) {
  now = now || new Date().toISOString();
  var a = body.action;
  function no(e) { return {ok: false, error: e || 'not_allowed'}; }
  if (!me || !me.id) return no('auth');
  var member = me.admin || (me.role === 'volunteer' && me.approved === true);
  var intern = me.role === 'trainee' && me.approved === true && ['xProfile','xPrograms','xInterns','xInternJoin','xInternDay','xInbox','xRead','xGrievanceAdd','xGrievances'].indexOf(a) >= 0;
  if (!member && !intern) return no();
  function low(s) { return String(s || '').trim().toLowerCase(); }
  function clean(s, n) { return String(s == null ? '' : s).trim().slice(0, n || 500); }
  function hasNumber(s) { return /(\d[\s-]?){10,}/.test(String(s).replace(/[०-९]/g, '0')); }
  function uid() { return now.replace(/\D/g, '') + Math.floor(Math.random() * 1e6); }
  function log(action, target) { db.add('XAudit', {id: uid(), userId: me.id, action: action, target: target || '', created: now}); }
  function postOf(id) { var p = db.rows('XPosts').filter(function (r) { return r.userId === id; })[0]; return p && p.post ? p : null; }
  var post = postOf(me.id);
  /* Is this record inside the area I look after? */
  function inScope(r) {
    if (me.admin) return true;
    if (!post) return false;
    if (low(r.state) !== low(me.state)) return false;
    if (post.post === 'state') return true;
    if (post.post === 'zone') return String(post.area).split(',').map(low).indexOf(low(r.district)) >= 0;
    return low(r.district) === low(me.district);
  }
  function mine(r) { return r.userId === me.id; }
  function newest(list, n) { return list.slice(-(n || 100)).reverse(); }
  function setStatus(patch) {
    var old = db.rows('XStatus').filter(mine)[0];
    var base = {name: me.name, district: me.district, state: me.state, updated: now};
    for (var k in patch) base[k] = patch[k];
    if (old) db.update('XStatus', old.id, base);
    else { base.id = uid(); base.userId = me.id; db.add('XStatus', base); }
  }

  if (a === 'xProfile') {
    var st = db.rows('XStatus').filter(mine)[0] || {};
    return {ok: true, role: me.role, post: post ? post.post : '', admin: !!me.admin, availability: st.availability || 'free', done: +st.done || 0,
      score: +st.score || 0, total: +st.total || 0,
      on: st.lastLesson || (st.updated && isFinite(Date.parse(st.updated)) ? new Date(Date.parse(st.updated)+330*60000).toISOString().slice(0,10) : '')};
  }
  if (a === 'xAvail') {
    if (['free', 'busy', 'leave'].indexOf(body.status) < 0) return no('bad');
    setStatus({availability: body.status}); return {ok: true};
  }
  if (a === 'xProgress') { /* reported by the member's phone: a record of effort, not proof */
    var d=Number(body.done), s=Number(body.score || 0), t=Number(body.total || 0);
    if (!Number.isInteger(d)||d<1||d>20||!Number.isInteger(s)||s<0||s>t||
        !(t===0 || (d===20 && t===20 && s>=12))) return no('bad');
    var cur=db.rows('XStatus').filter(mine)[0]||{}, patch={};
    if (d>(+cur.done||0)) {
      patch.done=d;
      patch.lastLesson=new Date(Date.parse(now)+330*60000).toISOString().slice(0,10);
    }
    if(t && s>(+cur.score||0)){patch.score=s;patch.total=t}
    if(Object.keys(patch).length)setStatus(patch);
    return {ok:true};
  }
  if (a === 'xTeam') {
    if (!me.admin && !post) return no();
    return {ok: true, team: db.rows('XStatus').filter(inScope).map(function (r) {
      var p = postOf(r.userId);
      return {userId: r.userId, name: r.name, district: r.district, state: r.state, availability: r.availability || 'free', done: +r.done || 0, score: r.score || '', total: r.total || '', post: p ? p.post : ''};
    })};
  }
  if (a === 'xSetPost') {
    if (!me.admin) return no();
    if (X_POSTS.indexOf(body.post) < 0 || !body.userId) return no('bad');
    var old = db.rows('XPosts').filter(function (r) { return r.userId === body.userId; })[0];
    var rec = {post: body.post, area: clean(body.area, 200), updated: now};
    if (old) db.update('XPosts', old.id, rec); else { rec.id = uid(); rec.userId = body.userId; db.add('XPosts', rec); }
    log('set_post:' + body.post, body.userId); return {ok: true};
  }
  if (a === 'xMsgs') {
    return {ok: true, msgs: newest(db.rows('XMsg').filter(function (r) {
      if (r.level === 'national') return true;
      if (r.level === 'state') return low(r.state) === low(me.state);
      return (low(r.district) === low(me.district) && low(r.state) === low(me.state)) || inScope(r);
    }), 50).map(function (r) { var ack = db.rows('XAck').some(function (x) { return x.userId === me.id && x.msgId === r.id; }); return {id: r.id, level: r.level || '', ack: ack, name: r.name, district: r.district, text: r.text, created: r.created}; })};
  }
  if (a === 'xSend') {
    var text = clean(body.text);
    if (!text) return no('bad');
    if (hasNumber(text)) return no('number');
    db.add('XMsg', {id: uid(), district: me.district, state: me.state, userId: me.id, name: me.name, text: text, created: now});
    return {ok: true};
  }
  if (a === 'xExpenseAdd') {
    var amt = Math.round(+body.amount), why = clean(body.purpose, 200);
    if (!(amt > 0 && amt <= 100000) || !why || !/^\d{4}-\d{2}-\d{2}$/.test(body.date) || hasNumber(why)) return no('bad');
    db.add('XExpense', {id: uid(), userId: me.id, name: me.name, district: me.district, state: me.state, date: body.date, amount: amt, purpose: why, status: 'pending', by: '', created: now});
    return {ok: true};
  }
  function canDecide(r) { return !mine(r) && (me.admin || (post && post.post !== 'supervisor' && inScope(r))); }
  if (a === 'xExpenses') {
    return {ok: true, items: newest(db.rows('XExpense').filter(function (r) { return mine(r) || canDecide(r); })).map(function (r) {
      return {id: r.id, name: r.name, district: r.district, date: r.date, amount: +r.amount, purpose: r.purpose, status: r.status, canDecide: r.status === 'pending' && canDecide(r)};
    })};
  }
  if (a === 'xExpenseDecide') { /* marks a claim only; no money moves from the app */
    var e = db.rows('XExpense').filter(function (r) { return r.id === body.id; })[0];
    if (!e || e.status !== 'pending' || !canDecide(e)) return no();
    if (['approved', 'rejected'].indexOf(body.status) < 0) return no('bad');
    db.update('XExpense', e.id, {status: body.status, by: me.id}); log('expense_' + body.status, e.id); return {ok: true};
  }
  if (a === 'xCampAdd') {
    if (!me.admin && !(post && post.post !== 'supervisor')) return no();
    var place = clean(body.place, 120);
    if (!place || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)) return no('bad');
    var c = {id: uid(), district: me.district, state: me.state, date: body.date, place: place, note: clean(body.note, 300), by: me.id, created: now};
    db.add('XCamp', c); log('camp_add', c.id); return {ok: true};
  }
  if (a === 'xCamps') {
    return {ok: true, items: newest(db.rows('XCamp').filter(function (r) {
      return (low(r.district) === low(me.district) && low(r.state) === low(me.state)) || inScope(r);
    })).map(function (r) { return {date: r.date, place: r.place, district: r.district, note: r.note}; })};
  }
  if (a === 'xGrievanceAdd') {
    var g = clean(body.text, 1000);
    if (!g) return no('bad');
    db.add('XGrievance', {id: uid(), userId: me.id, name: me.name, district: me.district, text: g, status: 'open', reply: '', created: now});
    return {ok: true};
  }
  if (a === 'xGrievances') { /* a complaint is seen only by its writer and the admin, never by coordinators */
    return {ok: true, items: newest(db.rows('XGrievance').filter(function (r) { return me.admin || mine(r); })).map(function (r) {
      return {id: r.id, name: r.name, district: r.district, text: r.text, status: r.status, reply: r.reply, canReply: !!me.admin && r.status === 'open'};
    })};
  }
  if (a === 'xGrievanceReply') {
    if (!me.admin) return no();
    var q = db.rows('XGrievance').filter(function (r) { return r.id === body.id; })[0], rep = clean(body.reply, 1000);
    if (!q || !rep) return no('bad');
    db.update('XGrievance', q.id, {reply: rep, status: 'closed'}); log('grievance_reply', q.id); return {ok: true};
  }
  return mHandle(body, me, db, now, {no: no, low: low, clean: clean, post: post, inScope: inScope, hasNumber: hasNumber, uid: uid, log: log, lead: me.admin || !!post});
}

/* Google Sheet storage. Sheets are created on first use; text is never read as a formula. */
function xDb() {
  var ss = rvBook_();
  var heads = {}; [X_HEAD, M_HEAD].forEach(function (o) { for (var k in o) heads[k] = o[k]; });
  function sh(n) {
    var s=ss.getSheetByName(n);
    if (!s) {s=ss.insertSheet(n);s.appendRow(heads[n]);s.getRange('A:Z').setNumberFormat('@');}
    return s;
  }
  function safe(v) { v = v == null ? '' : String(v); return /^[=+\-@]/.test(v) ? "'" + v : v; }
  return {
    rows: function (n) { var v = sh(n).getDataRange().getDisplayValues(), h = v.shift(); return v.map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = r[i]; }); return o; }); },
    add: function (n, o) {
      if (n==='XStatus') {
        var sheet=sh(n), columns=sheet.getRange(1,1,1,sheet.getLastColumn()).getDisplayValues()[0];
        if(columns.join('|')===heads[n].slice(0,-1).join('|'))sheet.getRange(1,heads[n].length).setValue('lastLesson');
        else if(columns.join('|')!==heads[n].join('|'))throw new Error('Check XStatus columns');
      }
      sh(n).appendRow(heads[n].map(function (k) { return safe(o[k]); })); },
    update: function (n, id, patch) {
      var s = sh(n), v = s.getDataRange().getDisplayValues(), h = v[0];
      for (var i = 1; i < v.length; i++) if (v[i][0] === id) { for (var k in patch) {
        if (k==='lastLesson' && n==='XStatus' && h.indexOf(k)<0) {
          if (h.join('|')!==heads[n].slice(0,-1).join('|')) throw new Error('Check XStatus columns');
          h.push(k);s.getRange(1,h.length).setValue(k);
        }
        s.getRange(i+1,h.indexOf(k)+1).setValue(safe(patch[k]));
      } return; }
    }
  };
}
if (typeof module !== 'undefined') module.exports = {xHandle: xHandle, X_HEAD: X_HEAD};
