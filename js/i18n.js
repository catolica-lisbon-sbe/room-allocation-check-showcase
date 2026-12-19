/* EN / PT switch (the design system's language switch in the ToolHeader). English is written in the page and
   the code; this file holds the Portuguese (pt-PT) for the header, the front page and the footer, and
   js/i18n-app.js adds the rest (files and results). The page always opens in English (owner, 04/12/2026); ?lang=pt in
   the address opens it in Portuguese. The choice is not remembered. Switching keeps the loaded files.
   - I18N.t('English text {n}', { n: 3 }): the text in the current language. A key "context|English" is used when
     the same English needs two Portuguese forms; English shows the part after "|".
   - Plain page text is translated where it is; an element with data-i18n="key" swaps its whole inner HTML
     (text with bold words or links), from I18N.html. Title, aria-label, alt and placeholder are translated too.
   - I18N.on(fn): fn runs after each switch, so the scripts redraw what they wrote. */
(function () {
  'use strict';
  try { localStorage.removeItem('studio-lang'); } catch (e) { /* the old saved choice, from before 04/12/2026 */ }
  var PT = {
    /* Header and footer */
    'Staff only': 'Só staff',
    'Demo version': 'Versão de demonstração',
    'Language': 'Idioma',
    'Room Allocation Check: front page': 'Room Allocation Check: página inicial',
    'Breadcrumb': 'Localização',
    'Switch to dark theme': 'Mudar para o tema escuro',
    'Switch to light theme': 'Mudar para o tema claro',
    'Dark theme': 'Tema escuro',
    'Light theme': 'Tema claro',
    'Bring Tracinho in': 'Chamar o Tracinho',
    'Hide Tracinho': 'Esconder o Tracinho',
    'Brought to you by': 'Feito por',

    /* Front page */
    'About this tool': 'Sobre esta ferramenta',
    'Every class in a room that fits, before term starts.': 'Cada aula numa sala à medida, antes de as aulas começarem.',
    'Compares the students enrolled in each class with the seats in its room, and suggests free rooms or swaps.':
      'Compara os alunos inscritos em cada aula com os lugares da sala e sugere salas livres ou trocas.',
    'Check room allocation': 'Verificar a alocação de salas',
    'Restricted to staff': 'Reservado a staff',
    'Have this ready': 'Tenha isto à mão',
    'Live demo': 'Demo ao vivo',
    'Pause demo': 'Pausar a demo',
    'Play demo': 'Reproduzir a demo',
    'How it works': 'Como funciona',
    'Personal data (GDPR)': 'Dados pessoais (RGPD)',
    'Two files, your rules, one fix list.': 'Dois ficheiros, as suas regras, uma lista de correções.',
    'Input': 'Entrada',
    'Processing · in the browser': 'Processamento · no browser',
    'Output': 'Saída',
    'Enrolments from the academic management system': 'Inscrições do sistema de gestão académica',
    'Cleaned by the macro to anonymize data.': 'Limpas pela macro para anonimizar os dados.',
    'Room allocation from the timetabling system': 'Alocação de salas do sistema de horários',
    'One click to get the timetable, or an extraction file.': 'Um clique para obter o horário, ou um ficheiro de extração.',
    'Room capacities': 'Capacidade das salas',
    'built in': 'incluída',
    'Seats per room; predefined or dropped in.': 'Lugares por sala; predefinidos ou carregados.',
    'Rules': 'Regras',
    'form': 'formulário',
    'You define when a class counts as overbooked or too big.': 'Define quando uma aula está sobrelotada ou numa sala grande demais.',
    'Check the file is anonymized': 'Confirma que o ficheiro está anonimizado',
    'A column with personal data prevents the upload.': 'Uma coluna com dados pessoais impede o carregamento.',
    'Match classes to rooms': 'Liga as aulas às salas',
    'Each class with its enrolments and its room\'s seats; joint classes are added up.':
      'Cada aula com os seus inscritos e os lugares da sala; as aulas conjuntas são somadas.',
    'Compare': 'Compara',
    'students > 100% of seats': 'alunos > 100% dos lugares',
    'students < 50% of seats': 'alunos < 50% dos lugares',
    'same room, same time': 'mesma sala, mesma hora',
    'Suggest': 'Sugere',
    'Free rooms of the right size, and swaps with a class at the same time.': 'Salas livres do tamanho certo e trocas com uma aula à mesma hora.',
    'Fixed rules · no AI · same input, same answer': 'Regras fixas · sem IA · os mesmos dados, a mesma resposta',
    'Problems': 'Problemas',
    'screen': 'ecrã',
    'Overbooked, too big and double bookings: room fit, free rooms and swaps.':
      'Sobrelotadas, em salas grandes demais e reservas duplas: ocupação, salas livres e trocas.',
    'All classes': 'Todas as aulas',
    'Every timetable row with its room, Dif and status, with Excel-style filters.': 'Cada linha do horário com a sala, Dif e estado, com filtros como no Excel.',
    'Report': 'Relatório',
    'The full check, or only what\'s shown.': 'A verificação completa, ou só o que está à vista.',
    'Anonymized file only': 'Só ficheiros anonimizados',
    'checked': 'verificado',
    'The page refuses an enrolment file that still has personal data.': 'A página recusa um ficheiro de inscrições que ainda tenha dados pessoais.',
    'Stays in the browser': 'Fica no browser',
    'local only': 'só local',
    'Files are read on this computer; nothing is uploaded, sent or saved.': 'Os ficheiros são lidos neste computador; nada é carregado, enviado ou guardado.',
    'Only what the check needs': 'Só o que a verificação precisa',
    'minimal': 'mínimo',
    'From the timetabling system, only course, section, room, day, time, weeks and unit are used.':
      'Do sistema de horários usa-se só a disciplina, o turno, a sala, o dia, a hora, as semanas e a unidade.',
    'No personal data in reports': 'Sem dados pessoais nos relatórios',
    'left out': 'excluídos',
    'Personal data in the timetable file is left out of every report.': 'Os dados pessoais do ficheiro do horário ficam fora de todos os relatórios.',
    'Clear at any time': 'Limpe a qualquer momento',
    '1 click': '1 clique',
    'Clear data removes the files; going back to this page clears them too.': 'Limpar dados remove os ficheiros; voltar a esta página também os limpa.',
    'Start': 'Começar',
    'Ready when you are.': 'Tudo pronto para começar.',

    /* The demo (also the page's own words) */
    'Add your files': 'Adicione os seus ficheiros',
    'Check the results': 'Veja os resultados',
    'Add the clean enrolment file': 'Adicione o ficheiro limpo das inscrições',
    'Get the timetable: every box turns green': 'Obtenha o horário: todas as caixas ficam verdes',
    'Click Next: Check the results': 'Clique em Seguinte: Veja os resultados',
    'Click Overbooked to see the problems': 'Clique em Sobrelotadas para ver os problemas',
    'Pick a free room of the right size': 'Escolha uma sala livre do tamanho certo',
    'Change the rules if you need to': 'Mude as regras se precisar',
    'Enrolments': 'Inscrições do sistema de gestão académica',
    'Choose the clean file': 'Escolher o ficheiro limpo',
    'or drop it here': 'ou largue-o aqui',
    'Clean file · {n} sections': 'Ficheiro limpo · {n} turnos',
    'Timetable': 'Horário',
    'Get timetable': 'Obter o horário',
    'Semester 1 · {n} classes': 'Semestre 1 · {n} aulas',
    'Room capacity': 'Capacidade das salas',
    'Built in · {n} rooms': 'Incluída · {n} salas',
    'All set.': 'Tudo pronto.',
    'Next: Check the results': 'Seguinte: Veja os resultados',
    'Results': 'Resultados',
    'Course': 'Disciplina',
    'Room': 'Sala',
    'When': 'Quando',
    'Room fit': 'Ocupação',
    'What to do': 'O que fazer',
    'pill|Overbooked': 'Sobrelotada',
    'pill|Double booking': 'Reserva dupla',
    'tile|Overbooked': 'Sobrelotadas',
    'tile|Too big': 'Grandes demais',
    'Double bookings': 'Reservas duplas',
    'OK': 'OK',
    '{n} seats': '{n} lugares',
    '{n} students over': '{n} alunos a mais',
    'Overlap in {w}': 'Sobreposição em {w}',
    '{n} weeks': '{n} semanas',
    'Free rooms': 'Salas livres',
    'No free room of the right size': 'Nenhuma sala livre do tamanho certo',
    '→ Move {c} to {r} in the timetabling system': '→ Mude {c} para a {r} no sistema de horários',
    'Problems ({n})': 'Problemas ({n})',
    'All classes (Excel view)': 'Todas as aulas (vista Excel)',
    'Not checked': 'Não verificadas',
    'The check runs again as soon as you change a rule.': 'A verificação corre de novo assim que muda uma regra.',
    'Overbooked when enrolled students are more than': 'Sobrelotada quando os alunos inscritos são mais de',
    'Too big when enrolled students are fewer than': 'Grande demais quando os alunos inscritos são menos de',
    '% of the seats': '% dos lugares',
    'Mon': 'Seg', 'Tue': 'Ter', 'Wed': 'Qua', 'Thu': 'Qui', 'Fri': 'Sex', 'Sat': 'Sáb', 'Sun': 'Dom'
  };
  var HTML = {
    'need-fenix': 'A exportação das <b>inscrições do sistema de gestão académica</b>, limpa pela macro (instruções no passo seguinte)',
    'you-decide': '<b>A decisão é sua:</b> corrija primeiro as aulas sobrelotadas, no sistema de horários.'
  };

  var q = /[?&]lang=(en|pt)\b/i.exec(location.search);
  var lang = q ? q[1].toLowerCase() : 'en'; /* always English first */

  var norm = function (s) { return String(s).replace(/\s+/g, ' ').trim(); };
  function t(en, vars) {
    var s = lang === 'pt' && PT[en] != null ? PT[en] : en.slice(en.indexOf('|') + 1);
    return vars ? s.replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; }) : s;
  }

  /* What the page says in English, read once before any script changes it. */
  var ATTRS = ['title', 'aria-label', 'alt', 'placeholder'];
  var texts = [], attrs = [], blocks = [];
  (function record() {
    var skip = function (el) { return el.closest('script, style, svg, textarea, [data-i18n]'); };
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var k = norm(n.nodeValue);
      if (k && /[A-Za-z]/.test(k) && !skip(n.parentElement)) {
        var m = /^(\s*)[\s\S]*?(\s*)$/.exec(n.nodeValue);
        texts.push({ node: n, en: k, lead: m[1], trail: m[2] });
      }
    }
    document.querySelectorAll('[' + ATTRS.join('], [') + ']').forEach(function (el) {
      ATTRS.forEach(function (a) { if (el.hasAttribute(a)) attrs.push({ el: el, a: a, en: norm(el.getAttribute(a)) }); });
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) { blocks.push({ el: el, en: el.innerHTML }); });
  })();

  /* Puts the page text in the current language. A text or attribute a script has since changed is left alone
     (that script redraws it in I18N.on). */
  function paint() {
    var both = function (v, en) { v = norm(v); return v === en || v === (PT[en] != null ? norm(PT[en]) : en); };
    texts.forEach(function (x) {
      if (x.node.isConnected && both(x.node.nodeValue, x.en)) x.node.nodeValue = x.lead + t(x.en) + x.trail;
    });
    attrs.forEach(function (x) {
      var v = x.el.getAttribute(x.a);
      if (v != null && both(v, x.en)) x.el.setAttribute(x.a, t(x.en));
    });
    blocks.forEach(function (x) {
      var k = x.el.getAttribute('data-i18n');
      x.el.innerHTML = lang === 'pt' && HTML[k] != null ? HTML[k] : x.en;
    });
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    document.querySelectorAll('.as-lang__opt').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
    });
  }

  var listeners = [];
  function set(l) {
    if (l === lang) return;
    lang = l;
    paint();
    listeners.forEach(function (fn) { try { fn(l); } catch (e) { console.error(e); } });
  }

  document.querySelectorAll('.as-lang__opt').forEach(function (b) {
    b.addEventListener('click', function () { set(b.getAttribute('data-lang')); });
  });

  // An error whose message can be shown again in the other language: I18N.error('No rooms in {f}.', { f: name }).
  function error(tpl, vars) {
    var e = new Error(t(tpl, vars));
    e.tpl = tpl; e.vars = vars;
    return e;
  }

  window.I18N = {
    get lang() { return lang; },
    t: t, set: set, error: error,
    msg: function (err) { return err && err.tpl ? t(err.tpl, err.vars) : t(String(err && err.message || err)); },
    num: function (n) { return Number(n).toLocaleString(lang === 'pt' ? 'pt-PT' : 'en'); },
    locale: function () { return lang === 'pt' ? 'pt-PT' : 'en-GB'; },
    on: function (fn) { listeners.push(fn); },
    // js/i18n-app.js adds the texts of the files and results pages.
    add: function (pt, html) {
      Object.keys(pt || {}).forEach(function (k) { PT[k] = pt[k]; });
      Object.keys(html || {}).forEach(function (k) { HTML[k] = html[k]; });
      if (lang === 'pt') paint();
    }
  };
  paint();
})();
