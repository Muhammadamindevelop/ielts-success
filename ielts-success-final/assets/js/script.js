/* script.js
  EDITABLE SETTINGS (top of file): change these values as needed
*/
// === Editable variables ===
const SETTINGS = {
  PRICE: 25000, // premium price in so'm — change as needed
  LANG: 'uz',   // default language: 'uz' or 'ru'
  PROMO_ITEMS: { // promo list in two languages - edit text here
    uz: [
      'Cambridge IELTS testlari (1–18)',
      '1000 ta IELTS so‘zi + sinonimlar',
      'Band 8–9 Writing namunalar va tahlil',
      'Top Speaking savollar va model javoblar',
      'Real Listening audio fayllar va transcript'
    ],
    ru: [
      'Тесты Cambridge IELTS (1–18)',
      '1000 слов IELTS + синонимы',
      'Примеры Writing 8–9 баллов и разбор',
      'Топ вопросы Speaking и модельные ответы',
      'Аудио файлы Listening и транскрипты'
    ]
  },
  TEXT: {
    uz: {
      heroTitle: 'IELTS Success',
      heroSubtitle: 'Imtihonga tayyorlanish uchun eng to\'liq materiallar.',
      promoTitle: 'Premium afzalliklari',
      whyTitle: 'Nega Premium?',
      whyText: 'Premium bo\'limda chuqur materiallar, real testlar va video darslar mavjud.'
    },
    ru: {
      heroTitle: 'IELTS Success',
      heroSubtitle: 'Полные материалы для подготовки к экзамену.',
      promoTitle: 'Преимущества Premium',
      whyTitle: 'Почему Premium?',
      whyText: 'В Premium содержатся углублённые материалы, реальные тесты и видеоуроки.'
    }
  }
};
// === End editable variables ===

// Helper: format price
function formatPrice(v) {
  return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// On page load, set language texts and promo list
document.addEventListener('DOMContentLoaded', () => {
  const langSelect = document.getElementById('langSelect');
  // Set initial language
  let lang = SETTINGS.LANG || 'uz';
  langSelect.value = lang;

  // Fill texts
  function applyTexts(l) {
    const t = SETTINGS.TEXT[l];
    document.getElementById('heroTitle').innerText = t.heroTitle;
    document.getElementById('heroSubtitle').innerText = t.heroSubtitle;
    document.getElementById('promoTitle').innerText = SETTINGS.TEXT[l].promoTitle;
    document.getElementById('whyTitle').innerText = SETTINGS.TEXT[l].whyTitle;
    document.getElementById('whyText').innerText = SETTINGS.TEXT[l].whyText;
    document.getElementById('priceText').innerText = formatPrice(SETTINGS.PRICE);
    // promo list
    const ul = document.getElementById('promoList');
    ul.innerHTML = '';
    SETTINGS.PROMO_ITEMS[l].forEach(i => {
      const li = document.createElement('li'); li.innerText = i; ul.appendChild(li);
    });
  }

  applyTexts(lang);

  // Language change
  langSelect.addEventListener('change', (e) => {
    applyTexts(e.target.value);
  });

  // Get started button goes to free page
  document.getElementById('getStarted').addEventListener('click', () => {
    window.location.href = 'free.html';
  });
  document.getElementById('goPremium').addEventListener('click', () => {
    window.location.href = 'premium.html';
  });
});

/* Simple client-only login + ID system (for demo)
  NOTE: This is client-side and not secure — OK for demo/test only.
  For production, implement server-side auth and secure payments.
*/
// registerUser(name,email) -> creates user object in localStorage and returns an ID like IELTS-XXXX
function registerUser(name,email) {
  const users = JSON.parse(localStorage.getItem('IS_USERS') || '[]');
  const id = 'IELTS-' + Math.random().toString(36).slice(2,8).toUpperCase();
  const u = { id, name, email, premium:false, created:Date.now() };
  users.push(u);
  localStorage.setItem('IS_USERS', JSON.stringify(users));
  localStorage.setItem('IS_CURRENT', id);
  return u;
}

// get current user object
function getCurrentUser() {
  const id = localStorage.getItem('IS_CURRENT');
  if(!id) return null;
  const users = JSON.parse(localStorage.getItem('IS_USERS') || '[]');
  return users.find(x=>x.id===id) || null;
}

// mark current user as premium (mock purchase)
function makeCurrentPremium() {
  const users = JSON.parse(localStorage.getItem('IS_USERS') || '[]');
  const id = localStorage.getItem('IS_CURRENT');
  const i = users.findIndex(x=>x.id===id);
  if(i===-1) return false;
  users[i].premium = true;
  localStorage.setItem('IS_USERS', JSON.stringify(users));
  return true;
}

// premium page logic: when premium.html loads it will call this function to fill content
function premiumPageInit() {
  const box = document.getElementById('accessBox');
  const content = document.getElementById('premiumContent');
  const user = getCurrentUser();
  // If no user -> show registration/login prompt (simple)
  if(!user) {
    box.innerHTML = `
      <div style="background:#fff;padding:12px;border-radius:8px;">
        <p>Premiumga kirish uchun avvalo <strong>Ro'yxatdan o'ting</strong> yoki <strong>Login</strong> qiling.</p>
        <p><button onclick="demoRegister()" class="btn primary">Demo ro'yxat</button> <button onclick="demoLogin()" class="btn">Login mavjud</button></p>
      </div>
    `;
    content.style.display='none';
    return;
  }
  // If user exists but not premium
  if(!user.premium) {
    box.innerHTML = `
      <div style="background:#fff;padding:12px;border-radius:8px;">
        <p>Sizning ID: <strong>${user.id}</strong></p>
        <p>Premium narxi: <strong>${formatPrice(SETTINGS.PRICE)}</strong></p>
        <p><button onclick="payDemo()" class="btn accent">To'lov qilish (demo)</button></p>
      </div>
    `;
    content.style.display='none';
    return;
  }
  // user is premium
  box.innerHTML = `<div style="background:#fff;padding:12px;border-radius:8px;"><p>Salom, <strong>${user.name}</strong> — siz premium foydalanuvchisiz. ID: <strong>${user.id}</strong></p></div>`;
  content.style.display='block';
}

// Demo helper functions for registration/login/purchase
function demoRegister() {
  const name = prompt('Ismingizni kiriting (demo):') || 'Demo User';
  const email = prompt('Email (demo):') || 'demo@example.com';
  const u = registerUser(name,email);
  alert('Ro\'yxatdan o\'tildi. Sizning ID: ' + u.id);
  window.location.reload();
}
function demoLogin() {
  const id = prompt('ILTS ID (misol: IELTS-XXXX):');
  if(!id) return;
  const users = JSON.parse(localStorage.getItem('IS_USERS') || '[]');
  const found = users.find(x=>x.id===id);
  if(!found) return alert('User topilmadi');
  localStorage.setItem('IS_CURRENT', found.id);
  alert('Login ok — ID: ' + found.id);
  window.location.reload();
}
function payDemo() {
  const ok = confirm('Demo to\'lov: ' + formatPrice(SETTINGS.PRICE) + '. Sotib olishni tasdiqlaysizmi?');
  if(!ok) return;
  const s = makeCurrentPremium();
  if(s) { alert('To\'lov muvaffaqiyatli! Siz premiumga aylanadingiz.'); window.location.reload(); }
  else alert('Xatolik');
}

// If premium.html is open, call init
if(window.location.pathname.includes('premium.html')) {
  document.addEventListener('DOMContentLoaded', premiumPageInit);
}
