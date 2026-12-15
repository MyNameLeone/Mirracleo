/* Mirracleo — vanilla JS, zero dependencies.
   Effects re-implemented from ideas in open-source collections:
   React Bits (DecryptedText), Magic UI (NumberTicker), Aceternity (spotlight),
   ui-fx-kit (scramble text), React Bits (ScrollVelocity), Codrops/VFX-JS (shaders). */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
/* phones & touch tablets: lighter effects, fewer frames */
const LITE = matchMedia('(hover: none), (max-width: 767px)').matches;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------------- i18n ---------------- */
const DICT = {
sr: {
 'meta.title': 'Mirracleo — Ne pravimo sajtove, već čudo',
 'meta.desc': 'Mirracleo nije agencija — samo ljudi koji ručno prave sajtove. Unikatan dizajn, čist kod, poštene cene od 300 do 800 €.',
 skip: 'Preskoči na sadržaj',
 'nav.about': 'O nama', 'nav.services': 'Usluge', 'nav.pricing': 'Cene', 'nav.process': 'Proces', 'nav.faq': 'Pitanja', 'nav.cta': 'Pišite nam',
 'hero.badge': 'Nismo agencija. Samo ljudi koji prave sajtove.',
 'hero.t1': 'Ne pravimo sajtove,', 'hero.t2': 'već\u00a0čudo.',
 'hero.sub': 'Mala ekipa dizajnera i programera. Bez menadžera, bez šablona, bez praznih priča — samo pažljiv rad i briga o svakom pikselu.',
 'hero.cta1': 'Započni projekat', 'hero.cta2': 'Pogledaj cene',
 'hero.priceLabel': 'cena sajta', 'hero.price': '300 € — 800 €', 'hero.timeLabel': 'rok izrade', 'hero.time': '1–4 nedelje', 'hero.langLabel': 'govorimo', 'hero.scroll': 'skroluj',
 'about.label': '01 — Ko smo mi',
 'about.title': 'Nismo agencija. <em>Samo ljudi.</em>', 'about.c0': '// nije agencija — samo ljudi', 'about.c1': 'nekoliko ljudi koji vole web', 'about.c2': 'oni koji prave vaš sajt', 'about.c3': 'ručno', 'about.c4': 'vaš sajt', 'about.c5': '// malo čudo ✦',
 'about.f1t': 'Direktan kontakt', 'about.f1d': 'Bez posrednika. Pišete onima koji zaista rade na vašem sajtu.',
 'about.f2t': 'Ručni rad', 'about.f2d': 'Nikakvih šablona. Svaki sajt dizajniramo od nule, baš za vas.',
 'about.f3t': 'Poštena cena', 'about.f3d': 'Od 300 do 800 €. Dogovaramo se unapred i cena se ne menja.',
 'svc.label': '02 — Šta radimo', 'svc.title': 'Sve što vašem sajtu treba. <em>Ništa suvišno.</em>',
 'svc.s1t': 'Landing stranica', 'svc.s1d': 'Jedna stranica koja prodaje. Jasna poruka i snažan prvi utisak.',
 'svc.s2t': 'Sajt za biznis', 'svc.s2d': 'Višestranični sajt za firmu, studio, restoran ili ličnu marku.',
 'svc.s3t': 'Online prodavnica', 'svc.s3d': 'Mala, brza prodavnica sa korpom, plaćanjem i lakim upravljanjem.',
 'svc.s4t': 'Redizajn', 'svc.s4d': 'Stari sajt dobija novi život: moderan izgled, bolja struktura, više poverenja.',
 'svc.s5t': 'Brzina i SEO', 'svc.s5d': 'Optimizacija do 100 u Lighthouse-u. Google voli brze sajtove — a i ljudi.',
 'svc.s6t': 'Podrška', 'svc.s6d': 'Ostajemo uz vas i posle lansiranja: izmene, ažuriranja, saveti.',
 'price.label': '03 — Cene', 'price.title': 'Iskrene cene. <em>Bez iznenađenja.</em>',
 'price.sub': 'Cena zavisi od složenosti. Dogovaramo je pre početka — i ostaje ista.',
 'price.p1d': 'Landing / sajt od jedne stranice', 'price.p1': '300 €',
 'price.p1f1': 'Unikatan dizajn', 'price.p1f2': 'Do 5 sekcija', 'price.p1f3': 'Prilagođeno mobilnim uređajima', 'price.p1f4': 'Osnovni SEO', 'price.p1f5': 'Kontakt forma', 'price.p1f6': '2 kruga izmena', 'price.p1t': '≈ 1–2 nedelje',
 'price.hot': 'Najpopularnije', 'price.p2d': 'Sajt za biznis', 'price.p2': '600 €',
 'price.p2f1': 'Do 6 stranica', 'price.p2f2': 'Animacije po meri', 'price.p2f3': 'Lako uređivanje sadržaja', 'price.p2f4': 'Do 2 jezika', 'price.p2f5': 'Analitika i SEO podešavanje', 'price.p2f6': '3 kruga izmena', 'price.p2t': '≈ 2–3 nedelje',
 'price.p3d': 'Složen projekat', 'price.p3': '800 €',
 'price.p3f1': '10+ stranica', 'price.p3f2': 'Napredne interakcije i WebGL', 'price.p3f3': 'Prodavnica ili rezervacije', 'price.p3f4': 'Integracije (CRM, plaćanje…)', 'price.p3f5': 'Više jezika', 'price.p3f6': 'Mesec dana prioritetne podrške', 'price.p3t': '≈ 3–4 nedelje',
 'price.cta': 'Izaberi', 'price.note': 'Treba vam nešto drugačije? Pišite nam — naći ćemo rešenje.',
 'proc.label': '04 — Kako radimo', 'proc.title': 'Četiri koraka <em>do sajta.</em>',
 'proc.s1t': 'Razgovor', 'proc.s1d': 'Slušamo, pitamo i razumemo vaš cilj i publiku.',
 'proc.s2t': 'Dizajn', 'proc.s2d': 'Prototip u Figmi. Vidite sve pre nego što napišemo ijedan red koda.',
 'proc.s3t': 'Razvoj', 'proc.s3d': 'Čist i brz kod, testiran na svim uređajima i pregledačima.',
 'proc.s4t': 'Lansiranje', 'proc.s4d': 'Objavljujemo, podešavamo sve i ostajemo u kontaktu.',
 'lab.hint': 'Dodirnite. Svaki piksel je živ — kao i naš rad.',
 'stats.label': '05 — Detalji', 'stats.title': 'Opsednuti <em>detaljima.</em>',
 'stats.s1': 'pažnje za svaki detalj', 'stats.s2': 'do prvog prikaza', 'stats.s3': 'jezika kojima govorimo', 'stats.s4': 'korišćenih šablona',
 'faq.label': '06 — Pitanja', 'faq.title': 'Česta <em>pitanja.</em>',
 'faq.q1': 'Koliko traje izrada?', 'faq.a1': 'Od 1 do 4 nedelje, u zavisnosti od složenosti. Tačan rok dogovaramo na početku.',
 'faq.q2': 'Šta treba da pripremim?', 'faq.a2': 'Tekstove, logo i fotografije. Ako ih nemate — pomoći ćemo i oko toga.',
 'faq.q3': 'Mogu li sam da menjam sadržaj?', 'faq.a3': 'Da. Po želji podešavamo jednostavan editor da tekstove i slike menjate bez nas.',
 'faq.q4': 'Radite li sa klijentima van Srbije?', 'faq.a4': 'Naravno. Radimo na daljinu sa celim svetom i govorimo srpski, engleski i ruski.',
 'faq.q5': 'Kako ide plaćanje?', 'faq.a5': '50% na početku, 50% pri lansiranju. Bez skrivenih troškova.',
 'faq.q6': 'Da li su hosting i domen uključeni?', 'faq.a6': 'Ne ulaze u cenu, ali pomažemo da ih izaberete i sve podesimo.',
 'ct.label': '07 — Kontakt', 'ct.title': 'Napravimo nešto <em>čime ćete se ponositi.</em>',
 'ct.sub': 'Opišite ideju u par rečenica — odgovaramo u roku od 24 sata.',
 'ct.name': 'Vaše ime', 'ct.contact': 'Email ili Telegram', 'ct.budget': 'Budžet', 'ct.unsure': 'Još ne znam', 'ct.msg': 'O projektu', 'ct.send': 'Pošalji',
 'ct.err': 'Popunite sva polja, molimo.', 'ct.ok': 'Otvaramo vaš email klijent — hvala! 🦁',
 'ft.made': 'Svaki sajt je malo čudo.', 'ft.top': 'Nazad na vrh ↑'
},
ru: {
 'meta.title': 'Mirracleo — Создаём не сайты, а чудо',
 'meta.desc': 'Mirracleo — не агентство, а люди, которые делают сайты руками. Уникальный дизайн, чистый код, честные цены от 300 до 800 €.',
 skip: 'Перейти к содержимому',
 'nav.about': 'О нас', 'nav.services': 'Услуги', 'nav.pricing': 'Цены', 'nav.process': 'Процесс', 'nav.faq': 'Вопросы', 'nav.cta': 'Написать',
 'hero.badge': 'Не агентство. Просто люди, которые делают сайты.',
 'hero.t1': 'Создаём не сайты,', 'hero.t2': 'а\u00a0чудо.',
 'hero.sub': 'Небольшая команда дизайнеров и разработчиков. Без менеджеров, без шаблонов, без воды — только внимательная работа и забота о каждом пикселе.',
 'hero.cta1': 'Начать проект', 'hero.cta2': 'Смотреть цены',
 'hero.priceLabel': 'цена сайта', 'hero.price': '300 € — 800 €', 'hero.timeLabel': 'сроки', 'hero.time': '1–4 недели', 'hero.langLabel': 'говорим на', 'hero.scroll': 'листайте',
 'about.label': '01 — Кто мы',
 'about.title': 'Не агентство. <em>Просто люди.</em>', 'about.c0': '// не агентство — просто люди', 'about.c1': 'несколько людей, влюблённых в веб', 'about.c2': 'те, кто делает ваш сайт', 'about.c3': 'руками', 'about.c4': 'ваш сайт', 'about.c5': '// маленькое чудо ✦',
 'about.f1t': 'Напрямую', 'about.f1d': 'Без посредников. Вы пишете тем, кто действительно делает ваш сайт.',
 'about.f2t': 'Ручная работа', 'about.f2d': 'Никаких шаблонов. Каждый сайт проектируем с нуля — именно под вас.',
 'about.f3t': 'Честная цена', 'about.f3d': 'От 300 до 800 €. Договариваемся заранее, и цена не меняется.',
 'svc.label': '02 — Что мы делаем', 'svc.title': 'Всё, что нужно сайту. <em>Ничего лишнего.</em>',
 'svc.s1t': 'Лендинг', 'svc.s1d': 'Одна страница, которая продаёт. Ясный посыл и сильное первое впечатление.',
 'svc.s2t': 'Сайт для бизнеса', 'svc.s2d': 'Многостраничный сайт для компании, студии, ресторана или личного бренда.',
 'svc.s3t': 'Интернет-магазин', 'svc.s3d': 'Небольшой быстрый магазин с корзиной, оплатой и простым управлением.',
 'svc.s4t': 'Редизайн', 'svc.s4d': 'Старый сайт получает новую жизнь: современный вид, понятная структура, больше доверия.',
 'svc.s5t': 'Скорость и SEO', 'svc.s5d': 'Оптимизация до 100 в Lighthouse. Google любит быстрые сайты — и люди тоже.',
 'svc.s6t': 'Поддержка', 'svc.s6d': 'Остаёмся рядом и после запуска: правки, обновления, советы.',
 'price.label': '03 — Цены', 'price.title': 'Честные цены. <em>Без сюрпризов.</em>',
 'price.sub': 'Цена зависит от сложности. Мы фиксируем её до старта — и она не меняется.',
 'price.p1d': 'Лендинг / одностраничный сайт', 'price.p1': '300 €',
 'price.p1f1': 'Уникальный дизайн', 'price.p1f2': 'До 5 блоков', 'price.p1f3': 'Адаптив под мобильные', 'price.p1f4': 'Базовое SEO', 'price.p1f5': 'Форма обратной связи', 'price.p1f6': '2 круга правок', 'price.p1t': '≈ 1–2 недели',
 'price.hot': 'Чаще выбирают', 'price.p2d': 'Сайт для бизнеса', 'price.p2': '600 €',
 'price.p2f1': 'До 6 страниц', 'price.p2f2': 'Анимации под вас', 'price.p2f3': 'Простое редактирование контента', 'price.p2f4': 'До 2 языков', 'price.p2f5': 'Аналитика и настройка SEO', 'price.p2f6': '3 круга правок', 'price.p2t': '≈ 2–3 недели',
 'price.p3d': 'Сложный проект', 'price.p3': '800 €',
 'price.p3f1': '10+ страниц', 'price.p3f2': 'Продвинутые интерактивы и WebGL', 'price.p3f3': 'Магазин или онлайн-запись', 'price.p3f4': 'Интеграции (CRM, оплата…)', 'price.p3f5': 'Несколько языков', 'price.p3f6': 'Месяц приоритетной поддержки', 'price.p3t': '≈ 3–4 недели',
 'price.cta': 'Выбрать', 'price.note': 'Нужно что-то другое? Напишите — найдём решение.',
 'proc.label': '04 — Как мы работаем', 'proc.title': 'Четыре шага <em>до сайта.</em>',
 'proc.s1t': 'Разговор', 'proc.s1d': 'Слушаем, задаём вопросы, понимаем вашу цель и аудиторию.',
 'proc.s2t': 'Дизайн', 'proc.s2d': 'Прототип в Figma. Вы видите всё до того, как написана первая строка кода.',
 'proc.s3t': 'Разработка', 'proc.s3d': 'Чистый и быстрый код, проверенный на всех устройствах и браузерах.',
 'proc.s4t': 'Запуск', 'proc.s4d': 'Публикуем, всё настраиваем и остаёмся на связи.',
 'lab.hint': 'Коснитесь. Каждый пиксель живой — как и наша работа.',
 'stats.label': '05 — Детали', 'stats.title': 'Одержимы <em>деталями.</em>',
 'stats.s1': 'внимания к каждой детали', 'stats.s2': 'до первой отрисовки', 'stats.s3': 'языка, на которых говорим', 'stats.s4': 'использованных шаблонов',
 'faq.label': '06 — Вопросы', 'faq.title': 'Частые <em>вопросы.</em>',
 'faq.q1': 'Сколько времени занимает работа?', 'faq.a1': 'От 1 до 4 недель в зависимости от сложности. Точный срок согласуем в начале.',
 'faq.q2': 'Что нужно подготовить?', 'faq.a2': 'Тексты, логотип и фотографии. Если их нет — поможем и с этим.',
 'faq.q3': 'Смогу ли я сам менять контент?', 'faq.a3': 'Да. По желанию настроим простой редактор, чтобы вы меняли тексты и картинки без нас.',
 'faq.q4': 'Работаете с клиентами не из Сербии?', 'faq.a4': 'Конечно. Работаем удалённо по всему миру и говорим на сербском, английском и русском.',
 'faq.q5': 'Как происходит оплата?', 'faq.a5': '50% в начале, 50% при запуске. Без скрытых платежей.',
 'faq.q6': 'Хостинг и домен включены?', 'faq.a6': 'Они не входят в стоимость, но мы поможем выбрать и всё настроим.',
 'ct.label': '07 — Контакт', 'ct.title': 'Сделаем то, <em>чем вы будете гордиться.</em>',
 'ct.sub': 'Опишите идею в паре предложений — ответим в течение 24 часов.',
 'ct.name': 'Ваше имя', 'ct.contact': 'Email или Telegram', 'ct.budget': 'Бюджет', 'ct.unsure': 'Пока не знаю', 'ct.msg': 'О проекте', 'ct.send': 'Отправить',
 'ct.err': 'Пожалуйста, заполните все поля.', 'ct.ok': 'Открываем ваш почтовый клиент — спасибо! 🦁',
 'ft.made': 'Каждый сайт — маленькое чудо.', 'ft.top': 'Наверх ↑'
}};
const EN = {
 'meta.title': document.title, 'meta.desc': $('meta[name=description]').content,
 'ct.err': 'Please fill in all fields.', 'ct.ok': 'Opening your email app — thank you! 🦁'
};
$$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.innerHTML.trim(); });
DICT.en = EN;
const LANGS = ['sr', 'en', 'ru'];
let lang = 'en';
const t = k => (DICT[lang] && DICT[lang][k]) || EN[k] || k;

function pickLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  const s = localStorage.getItem('lw-lang');
  if (LANGS.includes(s)) return s;
  for (const l of navigator.languages || [navigator.language]) {
    const b = (l || '').slice(0, 2).toLowerCase();
    if (b === 'sr' || b === 'hr' || b === 'bs' || b === 'sh' || b === 'me') return 'sr';
    if (b === 'ru' || b === 'uk' || b === 'be') return 'ru';
    if (b === 'en') return 'en';
  }
  return 'sr';
}

/* decrypt / scramble text (React Bits "DecryptedText", ui-fx-kit "Scramble") */
const GLYPHS = '!<>-_\\/[]{}—=+*^?#ABCDEFGHJKLMNOPQRSTUVWXYZ0123456789ЖЛЮЯŠĐČ';
function scramble(el, to) {
  if (RM) { el.textContent = to; return; }
  const from = el.textContent, len = Math.max(from.length, to.length), q = [];
  for (let i = 0; i < len; i++) { const s = Math.random() * 14 | 0; q.push([from[i] || '', to[i] || '', s, s + 8 + (Math.random() * 16 | 0)]); }
  let f = 0; cancelAnimationFrame(el._sc);
  const tick = () => {
    let out = '', done = 0;
    for (const [a, b, s, e] of q) {
      if (f >= e) { done++; out += b; }
      else if (f >= s) out += b === ' ' ? ' ' : GLYPHS[Math.random() * GLYPHS.length | 0];
      else out += a;
    }
    el.textContent = out;
    if (done < q.length) { f++; el._sc = requestAnimationFrame(tick); }
  };
  tick();
}

function applyLang(l, animate) {
  lang = l;
  document.documentElement.lang = l === 'sr' ? 'sr-Latn' : l;
  document.title = t('meta.title');
  $('meta[name=description]').content = t('meta.desc');
  localStorage.setItem('lw-lang', l);
  $$('[data-i18n]').forEach(el => {
    const v = t(el.dataset.i18n);
    const plain = !/[<&]/.test(v) && !el.children.length && v.length < 60 && !el.hasAttribute('data-split');
    if (animate && plain && el.offsetParent) scramble(el, v);
    else el.innerHTML = v;
  });
  splitHero();
  $$('.lang button').forEach((b, i) => {
    const on = b.dataset.lang === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    if (on) $('.lang-pill').style.transform = `translateX(${b.offsetLeft - 3}px)`;
  });
  const u = new URL(location); u.searchParams.set('lang', l); history.replaceState(null, '', u);
}
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  const go = () => applyLang(b.dataset.lang, true);
  document.startViewTransition && !RM ? document.startViewTransition(go) : go();
}));

/* hero title: split into masked words */
function splitHero() {
  let i = 0;
  $$('.hero-title [data-split]').forEach(line => {
    const words = line.textContent.trim().split(/[ \t\n]+/);
    if (line.classList.contains('grad')) {
      /* "magic" line: letters materialise one by one, a wave of light runs through them, sparkles twinkle around */
      const n = words.join('').length; let c = 0;
      line.innerHTML = '<span class="magic">' + words.map(w => '<span class="mw">' + [...w].map(ch =>
        `<span class="ch" data-ch="${ch}" style="--c:${c++};--n:${n}">${ch}</span>`).join('') + '</span>').join(' ') +
        Array.from({ length: 9 }, (_, k) => `<i class="spark" style="--x:${(4 + Math.random() * 92).toFixed(1)}%;--y:${(-8 + Math.random() * 112).toFixed(1)}%;--s:${Math.round(9 + Math.random() * 13)}px;--t:${(2.2 + Math.random() * 2.6).toFixed(2)}s;--dl:${(1.8 + k * .45 + Math.random()).toFixed(2)}s"></i>`).join('') + '</span>';
    } else {
      line.innerHTML = words.map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ');
    }
  });
  $('.hero-title').setAttribute('aria-label', $$('.hero-title .line').map(l => l.textContent).join(' '));
}
/* code window: lines get typed out when the editor scrolls into view */
$$('#editor .ln').forEach((l, i) => l.style.setProperty('--l', i));
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $('#editor').classList.add('typed'); o.disconnect(); } }, { threshold: .4 }).observe($('#editor'));

applyLang(pickLang(), false);
/* pause the hero's endless CSS loops when it is off screen */
new IntersectionObserver(([e]) => $('.hero').classList.toggle('idle', !e.isIntersecting)).observe($('.hero'));
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
$('#year').textContent = new Date().getFullYear();

/* ---------------- reveal on scroll ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, sib = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--d', `${Math.max(0, sib.indexOf(el)) * 80}ms`);
  el.classList.add('in'); io.unobserve(el);
}), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- counters (Magic UI "NumberTicker") ---------------- */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now(), d = 1800;
  const step = now => { const p = clamp((now - t0) / d, 0, 1), k = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * k); if (p < 1) requestAnimationFrame(step); };
  RM ? (el.textContent = to) : requestAnimationFrame(step);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* ---------------- WebGL hero: domain-warped violet/blue aurora liquid ---------------- */
(function gl() {
  const c = $('#gl'), g = c.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!g) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  #define OCT ${LITE ? 4 : 5}
  uniform vec2 r;uniform float t;uniform vec2 m;
  float h(vec2 p){p-=289.*floor((p+.5)/289.);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<OCT;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
  void main(){
    vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec2 mm=(m-.5)*vec2(r.x/r.y,1.);
    float d=length(p-mm);
    vec2 q=vec2(fbm(p*1.5+t*.05),fbm(p*1.5+vec2(5.2,1.3)-t*.04));
    vec2 w=vec2(fbm(p*1.3+3.*q+vec2(1.7,9.2)+t*.07),fbm(p*1.3+3.*q+vec2(8.3,2.8)-t*.06));
    float f=fbm(p*1.1+3.4*w+.6*exp(-d*2.6));
    vec3 hi=mix(vec3(.55,.3,1.),vec3(.18,.5,1.),smoothstep(.3,.7,w.x));
    vec3 c=mix(vec3(.02,.02,.05),vec3(.11,.05,.32),smoothstep(.22,.62,f));
    c=mix(c,hi,smoothstep(.52,.86,f)*.9);
    c=mix(c,mix(vec3(.75,.7,1.),vec3(.45,.9,1.),w.y),pow(smoothstep(.72,1.,f),3.)*.8);
    c+=vec3(.5,.3,1.)*.16*exp(-d*3.2);
    c*=smoothstep(1.3,.15,length((uv-vec2(.64,.5))*vec2(1.25,1.)));
    c+=(h(mod(gl_FragCoord.xy+t,289.))-.5)*.02;
    gl_FragColor=vec4(c,1.);
  }`;
  const sh = (type, src) => { const s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); return s; };
  const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, vs)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
  g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const loc = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
  const uR = g.getUniformLocation(pr, 'r'), uT = g.getUniformLocation(pr, 't'), uM = g.getUniformLocation(pr, 'm');
  // soft image → low resolution is invisible; drop further on slow GPUs
  let scale = LITE ? .32 : .5, vis = true, raf, slow = 0, last = 0, lastDraw = 0;
  const tm = { x: .7, y: .55 }, cm = { x: .7, y: .55 };
  const size = () => { c.width = c.clientWidth * scale | 0; c.height = c.clientHeight * scale | 0; g.viewport(0, 0, c.width, c.height); g.uniform2f(uR, c.width, c.height); };
  size(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); }, { passive: true });
  addEventListener('pointermove', e => { tm.x = e.clientX / innerWidth; tm.y = 1 - e.clientY / innerHeight; }, { passive: true });
  const t0 = performance.now();
  const loop = now => {
    if (vis && !RM) raf = requestAnimationFrame(loop);
    if (LITE && now - lastDraw < 32) return; // phones: 30 fps is plenty for a slow liquid
    const fb = LITE ? 48 : 24;
    if (last && now - last > fb && ++slow > 20 && scale > .2) { scale *= .8; slow = 0; size(); }
    last = now; lastDraw = now; cm.x = lerp(cm.x, tm.x, .04); cm.y = lerp(cm.y, tm.y, .04);
    g.uniform1f(uT, RM ? 12 : (now - t0) / 1000); g.uniform2f(uM, cm.x, cm.y);
    g.drawArrays(g.TRIANGLES, 0, 3);
  };
  const start = () => { cancelAnimationFrame(raf); last = 0; if (vis && !document.hidden) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; start(); }).observe(c);
  document.addEventListener('visibilitychange', start);
})();

/* ---------------- ambient stars: slow drift, twinkle, scroll parallax (30 fps, ~100 points) ---------------- */
(function stars() {
  const c = $('#stars'), x = c.getContext('2d'); if (RM) return;
  let W, H, S = [], last = 0, sy = scrollY;
  const COL = ['196,181,253', '147,197,253', '165,180,252', '103,232,249'];
  const build = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, (W * H / 14000) | 0);
    S = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .2 + Math.random() * .8, r: .4 + Math.random() * 1.1,
      p: Math.random() * 6.28, s: .4 + Math.random() * 1.2, c: COL[Math.random() * COL.length | 0] }));
  };
  build(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (LITE) loop(performance.now()); }, 200); }, { passive: true });
  const loop = now => {
    if (!LITE) requestAnimationFrame(loop);
    if (!LITE && (document.hidden || now - last < 33)) return; last = now;
    const dy = scrollY - sy; sy = scrollY; x.clearRect(0, 0, W, H);
    for (const s of S) {
      s.y -= .06 * s.z + dy * .08 * s.z; s.x += Math.sin(now / 9000 + s.p) * .03;
      if (s.y < -5) s.y += H + 10; else if (s.y > H + 5) s.y -= H + 10;
      const a = (.25 + .35 * Math.sin(now / 1000 * s.s + s.p)) * s.z;
      x.fillStyle = `rgba(${s.c},${a.toFixed(3)})`; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
    }
  };
  requestAnimationFrame(loop);
})();

/* ---------------- particle text (canvas 2D, typed arrays, batched by colour) ---------------- */
(function particles() {
  const c = $('#particles'), x = c.getContext('2d', { alpha: false }); let N = 0, HX, HY, PX, PY, VX, VY, CI, W, H, S = 3, vis = false, raf, built = false;
  const COLS = ['#e0e7ff', '#c4b5fd', '#a78bfa', '#8b5cf6', '#6366f1', '#3b82f6', '#22d3ee'];
  const mouse = { x: -9999, y: -9999 };
  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const o = document.createElement('canvas'), ox = o.getContext('2d', { willReadFrequently: true }); o.width = W; o.height = H;
    // narrow screens: two lines so the letters stay big enough to read as particles
    const lines = W < 640 ? ['MIRRA', 'CLEO'] : ['MIRRACLEO']; let fs = H * (lines.length > 1 ? .34 : .5);
    const font = () => { ox.font = `800 ${fs}px Unbounded, sans-serif`; }; font();
    while (Math.max(...lines.map(l => ox.measureText(l).width)) > W * .88) { fs *= .94; font(); }
    ox.textAlign = 'center'; ox.textBaseline = 'middle'; ox.fillStyle = '#fff';
    const lh = fs * 1.08, y0 = H / 2 - 12 - lh * (lines.length - 1) / 2;
    lines.forEach((l, i) => ox.fillText(l, W / 2, y0 + i * lh));
    const d = ox.getImageData(0, 0, W, H).data, gap = Math.max(4, Math.round(W / 270)), pts = [];
    for (let yy = 0; yy < H; yy += gap) for (let xx = 0; xx < W; xx += gap) if (d[(yy * W + xx) * 4 + 3] > 128) pts.push(xx, yy);
    const n = pts.length / 2, oPX = PX, oPY = PY, oN = N;
    HX = new Float32Array(n); HY = new Float32Array(n); PX = new Float32Array(n); PY = new Float32Array(n); VX = new Float32Array(n); VY = new Float32Array(n); CI = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      HX[i] = pts[i * 2]; HY[i] = pts[i * 2 + 1];
      PX[i] = i < oN ? oPX[i] : Math.random() * W; PY[i] = i < oN ? oPY[i] : H + Math.random() * 200;
      CI[i] = Math.min(COLS.length - 1, ((HX[i] / W) * COLS.length + (Math.random() - .5) * 1.2) | 0);
    }
    N = n; S = gap * .62; built = true;
  }
  function frame() {
    x.fillStyle = '#08081a'; x.fillRect(0, 0, W, H);
    const R = 110, R2 = R * R, mx = mouse.x, my = mouse.y;
    for (let i = 0; i < N; i++) {
      const dx = PX[i] - mx, dy = PY[i] - my, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const dd = Math.sqrt(d2) || 1, f = (R - dd) / R * 5.5; VX[i] += dx / dd * f; VY[i] += dy / dd * f; }
      VX[i] = (VX[i] + (HX[i] - PX[i]) * .05) * .82; VY[i] = (VY[i] + (HY[i] - PY[i]) * .05) * .82;
      PX[i] += VX[i]; PY[i] += VY[i];
    }
    for (let k = 0; k < COLS.length; k++) {
      x.fillStyle = COLS[k];
      for (let i = 0; i < N; i++) if (CI[i] === k) x.fillRect(PX[i], PY[i], S, S);
    }
    if (vis) raf = requestAnimationFrame(frame);
  }
  const pos = e => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  c.addEventListener('pointermove', pos, { passive: true });
  c.addEventListener('pointerdown', pos, { passive: true });
  c.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  const run = () => { cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => {
    vis = e.isIntersecting;
    if (vis && !built) (document.fonts ? document.fonts.load('800 100px Unbounded') : Promise.resolve()).then(build).then(run); else run();
  }, { rootMargin: '80px' }).observe(c);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => built && build(), 200); }, { passive: true });
})();

/* ---------------- magnetic buttons + spotlight cards (fine pointers only) ---------------- */
if (FINE && !RM) {
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .32}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  $$('.spot').forEach(card => card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px');
  }));
}

/* ---------------- footer: gradient spotlight through outlined text ---------------- */
(function mark() {
  const el = $('#mark'); let on = false;
  new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(el);
  const set = (px, py) => { el.style.setProperty('--mx', px + 'px'); el.style.setProperty('--my', py + 'px'); };
  if (FINE) addEventListener('pointermove', e => { if (!on) return; const r = el.getBoundingClientRect(); set(e.clientX - r.left, e.clientY - r.top); }, { passive: true });
  else if (RM) set(el.clientWidth / 2, el.clientHeight / 2);
  else { const t0 = performance.now(); let raf = 0, lt = 0; const auto = now => { raf = on ? requestAnimationFrame(auto) : 0; if (now - lt < 33) return; lt = now; set((.5 + .45 * Math.sin((now - t0) / 2600)) * el.clientWidth, el.clientHeight * .5); };
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !raf) raf = requestAnimationFrame(auto); }).observe(el); }
})();

/* ---------------- scroll-driven: nav, progress, process beam, marquee velocity ---------------- */
const bar = $('.progress-bar'), nav = $('#nav'), steps = $('.steps'), stepEls = $$('.step'), track = $('.marquee-track'), root = document.documentElement;
const links = $$('.nav-links a'), secs = links.map(a => $(a.getAttribute('href')));
let lastY = scrollY, vel = 0, ticking = false;
let docH = 0; const measureDoc = () => { docH = Math.max(1, root.scrollHeight - innerHeight); };
measureDoc(); addEventListener('resize', measureDoc, { passive: true }); addEventListener('load', measureDoc);
if ('ResizeObserver' in window) new ResizeObserver(measureDoc).observe(document.body);
function onScroll() {
  // reads
  const y = scrollY, dy = y - lastY; lastY = y;
  const sr = steps.getBoundingClientRect(), H = innerHeight;
  let cur = -1; if (!LITE) secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < H * .4) cur = i; });
  // writes
  if (dy > 6 && y > 400) nav.classList.add('hide'); else if (dy < -6) nav.classList.remove('hide');
  vel = clamp(vel + dy * .1, -40, 40);
  bar.style.transform = `scaleX(${(y / docH).toFixed(4)})`;
  if (sr.bottom > -200 && sr.top < H) {
    const sp = clamp((H * .7 - sr.top) / (sr.height * .9 + 1), 0, 1);
    steps.style.setProperty('--prog', sp.toFixed(3));
    stepEls.forEach((s, i) => s.classList.toggle('lit', sp >= i / (stepEls.length - 1) - .02));
  }
  if (!LITE) links.forEach((a, i) => a.classList.toggle('on', i === cur));
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
if (LITE) track.classList.add('css-run');
else if (!RM) {
  let half = 0, mx = 0, mvis = true;
  const measure = () => { half = track.scrollWidth / 2; }; measure();
  addEventListener('resize', measure, { passive: true }); if (document.fonts) document.fonts.ready.then(measure);
  new IntersectionObserver(([e]) => { mvis = e.isIntersecting; }).observe(track);
  (function loop() {
    vel *= .92;
    if (mvis) {
      mx -= .8 + Math.abs(vel) * .5;
      if (mx <= -half) mx += half;
      track.style.transform = `translate3d(${mx}px,0,0) skewX(${clamp(-vel * .35, -10, 10)}deg)`;
    }
    requestAnimationFrame(loop);
  })();
}

/* ---------------- form → mailto ---------------- */
$$('[data-plan]').forEach(a => a.addEventListener('click', () => { const r = $(`input[name=budget][value="€${a.dataset.plan}"]`); if (r) r.checked = true; }));
$('#form').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, st = $('.form-status'); let ok = true;
  ['name', 'contact', 'msg'].forEach(n => { const i = f[n], bad = !i.value.trim(); i.parentElement.classList.toggle('err', bad); if (bad) ok = false; });
  if (!ok) { st.textContent = t('ct.err'); return; }
  const body = `${f.name.value}\n${f.contact.value}\nBudget: ${f.budget.value}\n\n${f.msg.value}`;
  location.href = `mailto:MyNameIsLeone7@gmail.com?subject=${encodeURIComponent('Mirracleo — ' + f.name.value)}&body=${encodeURIComponent(body)}`;
  st.textContent = t('ct.ok');
});
})();
