/* Data layer: Supabase when configured, otherwise a demo store in this browser. */
(function () {
  'use strict';
  var cfg = window.ET_CONFIG || {};
  var live = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && cfg.SUPABASE_URL.indexOf('YOUR-PROJECT') === -1 && window.supabase);
  var sb = live ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

  function makeCode() {
    var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', out = '', b = new Uint8Array(6);
    crypto.getRandomValues(b);
    for (var i = 0; i < 6; i++) out += A[b[i] % A.length];
    return out;
  }
  function normCode(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); }
  function friendly(e) {
    var m = (e && (e.message || e.error_description)) || '';
    if (/ticket_not_found/.test(m)) return 'not_found';
    if (/ticket_closed/.test(m)) return 'closed';
    if (/ticket_full/.test(m)) return 'full';
    return m || 'error';
  }

  /* ---------- live (Supabase) ---------- */
  var Live = {
    mode: 'live',
    getTicket: async function (code) {
      var r = await sb.rpc('get_exit_ticket', { p_code: normCode(code) });
      if (r.error) throw r.error;
      return (r.data && r.data[0]) || null;
    },
    submit: async function (code, b) {
      var r = await sb.rpc('submit_exit_ticket', { p_code: normCode(code), p_name: b.name, p_learned: b.learned, p_level: b.level, p_feeling: b.feeling, p_extra: b.extra || '' });
      if (r.error) throw new Error(friendly(r.error));
    },
    session: async function () { var r = await sb.auth.getSession(); return r.data.session; },
    onAuth: function (cb) { sb.auth.onAuthStateChange(function (ev, s) { cb(ev, s); }); },
    signUp: async function (email, password) {
      var r = await sb.auth.signUp({ email: email, password: password, options: { emailRedirectTo: location.origin + '/teacher.html' } });
      if (r.error) throw r.error;
      return { needsConfirm: !r.data.session };
    },
    signIn: async function (email, password) { var r = await sb.auth.signInWithPassword({ email: email, password: password }); if (r.error) throw r.error; },
    signOut: async function () { await sb.auth.signOut(); },
    resetPassword: async function (email) { var r = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/teacher.html' }); if (r.error) throw r.error; },
    updatePassword: async function (pw) { var r = await sb.auth.updateUser({ password: pw }); if (r.error) throw r.error; },
    listTickets: async function () {
      var r = await sb.from('exit_tickets').select('id,title,code,is_open,created_at').order('created_at', { ascending: false });
      if (r.error) throw r.error; return r.data;
    },
    createTicket: async function (title) {
      for (var i = 0; i < 5; i++) {
        var r = await sb.from('exit_tickets').insert({ title: title, code: makeCode() }).select('id,title,code,is_open,created_at').single();
        if (!r.error) return r.data;
        if (r.error.code !== '23505') throw r.error; // retry only on duplicate code
      }
      throw new Error('Could not make a class code. Try again.');
    },
    setOpen: async function (id, open) { var r = await sb.from('exit_tickets').update({ is_open: open }).eq('id', id); if (r.error) throw r.error; },
    deleteTicket: async function (id) { var r = await sb.from('exit_tickets').delete().eq('id', id); if (r.error) throw r.error; },
    listResponses: async function (ticketId) {
      var r = await sb.from('exit_ticket_responses').select('id,student_name,learned,level,feeling,extra,created_at').eq('ticket_id', ticketId).order('created_at', { ascending: true });
      if (r.error) throw r.error; return r.data;
    },
    deleteResponse: async function (id) { var r = await sb.from('exit_ticket_responses').delete().eq('id', id); if (r.error) throw r.error; }
  };

  /* ---------- demo (this browser only) ---------- */
  var KEY = 'et-demo-v1', mem = null;
  function seed() {
    var t0 = Date.now() - 3600e3, id = 'demo-ticket';
    var rows = [['Amira', 'Plants need sunlight and water to grow big.', 'can', 'happy', ''], ['Ben', 'Roots drink water from the soil.', 'can', 'happy', 'Can we plant beans?'], ['Chloe', 'Leaves use sunlight to make food.', 'help', 'okay', ''], ['Dev', 'Seeds grow into tiny seedlings.', 'can', 'happy', ''], ['Ella', 'Plants need air too!', 'help', 'unsure', ''], ['Hamza', 'I am not sure what roots do.', 'more', 'help', 'Can you show me again?'], ['Isla', 'Flowers make seeds.', 'help', 'okay', ''], ['Layla', 'Leaves are green.', 'more', 'unsure', '']];
    return { tickets: [{ id: id, title: 'How plants grow', code: 'DEMO42', is_open: true, created_at: new Date(t0).toISOString() }],
      responses: rows.map(function (r, i) { return { id: 'r' + i, ticket_id: id, student_name: r[0], learned: r[1], level: r[2], feeling: r[3], extra: r[4], created_at: new Date(t0 + i * 90e3).toISOString() }; }) };
  }
  function load() { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { mem = seed(); } return mem; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } }
  var demoSession = null;
  try { if (sessionStorage.getItem('et-demo-in')) demoSession = { user: { email: 'demo@teacher' } }; } catch (e) { }
  var authCbs = [];
  function fire(ev) { authCbs.forEach(function (cb) { cb(ev, demoSession); }); }
  var Demo = {
    mode: 'demo',
    getTicket: async function (code) { var t = load().tickets.find(function (x) { return x.code === normCode(code); }); return t ? { title: t.title, is_open: t.is_open } : null; },
    submit: async function (code, b) {
      var d = load(), t = d.tickets.find(function (x) { return x.code === normCode(code); });
      if (!t) throw new Error('not_found'); if (!t.is_open) throw new Error('closed');
      d.responses.push({ id: 'r' + Date.now(), ticket_id: t.id, student_name: b.name, learned: b.learned, level: b.level, feeling: b.feeling, extra: b.extra || '', created_at: new Date().toISOString() }); save();
    },
    session: async function () { return demoSession; },
    onAuth: function (cb) { authCbs.push(cb); },
    signUp: async function () { return Demo.signIn().then(function () { return { needsConfirm: false }; }); },
    signIn: async function () { demoSession = { user: { email: 'demo@teacher' } }; try { sessionStorage.setItem('et-demo-in', '1'); } catch (e) { } fire('SIGNED_IN'); },
    signOut: async function () { demoSession = null; try { sessionStorage.removeItem('et-demo-in'); } catch (e) { } fire('SIGNED_OUT'); },
    resetPassword: async function () { },
    updatePassword: async function () { },
    listTickets: async function () { return load().tickets.slice().sort(function (a, b) { return b.created_at.localeCompare(a.created_at); }); },
    createTicket: async function (title) { var t = { id: 'demo-' + Date.now(), title: title, code: makeCode(), is_open: true, created_at: new Date().toISOString() }; load().tickets.push(t); save(); return t; },
    setOpen: async function (id, open) { var t = load().tickets.find(function (x) { return x.id === id; }); if (t) { t.is_open = open; save(); } },
    deleteTicket: async function (id) { var d = load(); d.tickets = d.tickets.filter(function (x) { return x.id !== id; }); d.responses = d.responses.filter(function (x) { return x.ticket_id !== id; }); save(); },
    listResponses: async function (tid) { return load().responses.filter(function (r) { return r.ticket_id === tid; }); },
    deleteResponse: async function (id) { var d = load(); d.responses = d.responses.filter(function (r) { return r.id !== id; }); save(); }
  };

  window.ETData = live ? Live : Demo;
  window.ETData.normCode = normCode;
})();
