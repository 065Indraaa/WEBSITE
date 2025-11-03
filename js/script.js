/* script.js
   Centralized JS for multi-page frontend.
   Clubs data is embedded here (static). Later you can replace data fetch from backend.
*/

const clubs = {
  liga1: [
    { id: 'persib', name: 'Persib Bandung', city: 'Bandung', year: '1919', color: '#003087', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/0/0a/Logo_Persib_Bandung_2023.svg/512px-Logo_Persib_Bandung_2023.svg.png', history: 'Didirikan 1919, juara Liga 1 beberapa kali, fanbase Bobotoh.', coach: 'Bojan Hodak', nickname: 'Maung Bandung', stadium: { name: 'Gelora Bandung Lautan Api', capacity: '38000', loc: 'Bandung, Jawa Barat', desc: 'Markas ikonik dengan atmosfer panas.' }, players: [{no:10, name:'Marc Klok', pos:'Gelandang', nat:'Indonesia'}, {no:97, name:'David da Silva', pos:'Penyerang', nat:'Brasil'}, {no:9, name:'Ciro Alves', pos:'Penyerang', nat:'Brasil'}] },
    { id: 'persija', name: 'Persija Jakarta', city: 'Jakarta', year: '1928', color: '#FF6200', logo: 'https://upload.wikimedia.org/wikipedia/en/6/6c/Persija_Jakarta_logo.svg', history: 'Didirikan 1928, juara Liga 1 2018, fanbase The Jakmania.', coach: 'Maurício Souza', nickname: 'Macan Kemayoran', stadium: { name: 'Jakarta International Stadium', capacity: '82000', loc: 'Jakarta', desc: 'Stadion modern bertaraf dunia.' }, players: [{no:6, name:'Rizky Ridho', pos:'Bek', nat:'Indonesia'}, {no:99, name:'Ondřej Kúdela', pos:'Bek', nat:'Ceko'}] },
    { id: 'arema', name: 'Arema FC', city: 'Malang', year: '1987', color: '#0047AB', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/2/20/Arema_FC_logo.svg/512px-Arema_FC_logo.svg.png', history: 'Didirikan 1987, juara Liga beberapa kali, fanbase Aremania.', coach: 'Joel Cornelli', nickname: 'Singo Edan', stadium: { name: 'Kanjuruhan', capacity: '38000', loc: 'Malang', desc: 'Stadion bersejarah.' }, players: [{no:87, name:'Julian Guevara', pos:'Gelandang', nat:'Kolombia'}, {no:41, name:'Dendi Santoso', pos:'Penyerang', nat:'Indonesia'}] }
  ],
  liga2: [
    { id: 'persipura', name: 'Persipura Jayapura', city: 'Jayapura', year: '1974', color: '#FF0000', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/0/0a/Persipura_Jayapura_logo.png/512px-Persipura_Jayapura_logo.png', history: 'Didirikan 1974, juara Liga 4 kali.', coach: 'Jacksen F. Tiago', nickname: 'Mutiara Hitam', stadium: { name: 'Mandala', capacity: '30000', loc: 'Jayapura', desc: 'Stadion di Papua.' }, players: [{no:10, name:'Boaz Solossa', pos:'Penyerang', nat:'Indonesia'}] },
    { id: 'sriwijaya', name: 'Sriwijaya FC', city: 'Palembang', year: '1976', color: '#FFD700', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/0/0a/Sriwijaya_FC_logo.png/512px-Sriwijaya_FC_logo.png', history: 'Didirikan 1976, juara Liga 2007.', coach: 'Liestiadi', nickname: 'Laskar Wong Kito', stadium: { name: 'Gelora Sriwijaya', capacity: '23000', loc: 'Palembang', desc: 'Stadion di Palembang.' }, players: [{no:5, name:'Ambrizal', pos:'Bek', nat:'Indonesia'}] }
  ]
};

/* Utility: safe image (fallback) */
function safeImage(url, fallback) {
  const img = new Image();
  img.src = url || '';
  img.onerror = function(){ this.src = fallback; };
  return img.src;
}

/* --- Liga page logic --- */
function populateClubs(ligaName) {
  const gridId = ligaName === 'liga1' ? 'liga1-grid' : 'liga2-grid';
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const list = ligaName === 'liga1' ? clubs.liga1 : clubs.liga2;
  grid.innerHTML = '';
  list.forEach((club, i) => {
    const card = document.createElement('article');
    card.className = 'club-card';
    const logo = club.logo || 'assets/default-club.png';
    card.innerHTML = `
      <img class="club-logo" src="${logo}" alt="${club.name}">
      <h3 class="club-name">${club.name}</h3>
      <p class="club-city">${club.city}</p>
      <a class="detail-btn" href="detail.html?id=${encodeURIComponent(club.id)}">Lihat Detail</a>
    `;
    grid.appendChild(card);
  });
}

/* --- Detail page logic --- */
function showClubDetailFromQuery() {
  const el = document.getElementById('club-detail');
  if (!el) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    el.innerHTML = '<p>ID klub tidak ditemukan pada URL.</p>';
    return;
  }
  const club = [...clubs.liga1, ...clubs.liga2].find(c => c.id === id);
  if (!club) {
    el.innerHTML = '<p>Klub tidak ditemukan.</p>';
    return;
  }
  const logo = club.logo || 'assets/default-club.png';
  const stadiumImg = (club.stadium && club.stadium.img) ? club.stadium.img : 'assets/default-stadium.jpg';
  el.innerHTML = `
    <div class="detail-header">
      <img src="${logo}" alt="${club.name}">
      <div>
        <h2>${club.name}</h2>
        <p>${club.city} — Berdiri ${club.year}</p>
        <p>Pelatih: ${club.coach || '-'}</p>
        <p>Julukan: ${club.nickname || '-'}</p>
      </div>
    </div>
    <div style="margin-top:1rem;">
      <h3>Sejarah</h3>
      <p>${club.history || '-'}</p>
      <h3>Stadion</h3>
      <img src="${stadiumImg}" alt="${club.stadium ? club.stadium.name : 'Stadion'}" style="width:100%;max-width:900px;border-radius:12px;margin-top:0.5rem;box-shadow:var(--shadow)">
      <p style="margin-top:0.5rem;"><strong>${club.stadium ? club.stadium.name : '-'}</strong> — Kapasitas: ${club.stadium ? club.stadium.capacity : '-' } | ${club.stadium ? club.stadium.loc : '-'}</p>
      <h3>Susunan Pemain Terbaru</h3>
      <div class="players-grid">
        ${ (club.players||[]).map(p => `<div class="player-card"><strong>#${p.no} ${p.name}</strong><br>${p.pos} | ${p.nat}</div>`).join('') }
      </div>
    </div>
  `;
}

/* --- Page init handlers --- */
document.addEventListener('DOMContentLoaded', function(){
  // Liga page buttons
  const liga1Btn = document.getElementById('liga1-btn');
  const liga2Btn = document.getElementById('liga2-btn');
  if (liga1Btn && liga2Btn) {
    liga1Btn.addEventListener('click', () => {
      liga1Btn.classList.add('active');
      liga2Btn.classList.remove('active');
      document.getElementById('liga1-grid').style.display = 'grid';
      document.getElementById('liga2-grid').style.display = 'none';
      populateClubs('liga1');
    });
    liga2Btn.addEventListener('click', () => {
      liga2Btn.classList.add('active');
      liga1Btn.classList.remove('active');
      document.getElementById('liga2-grid').style.display = 'grid';
      document.getElementById('liga1-grid').style.display = 'none';
      populateClubs('liga2');
    });
    // initial
    populateClubs('liga1');
  }

  // Contact form
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Pesan terkirim! Terima kasih.');
      form.reset();
    });
  }

  // Detail page init
  if (window.location.pathname.endsWith('detail.html')) {
    showClubDetailFromQuery();
  }

  // === Timeline Modal Logic (index.html) ===
  const modal = document.getElementById('timeline-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalImg = document.getElementById('modal-img');
  const closeBtn = document.querySelector('.modal-close');

  if (modal) {
    document.querySelectorAll('.timeline-item').forEach(item => {
      item.addEventListener('click', () => {
        modalTitle.textContent = item.dataset.title || 'Tanpa Judul';
        modalDesc.textContent = item.dataset.desc || 'Tidak ada deskripsi.';
        modalImg.src = item.dataset.img || 'assets/default-stadium.jpg';
        modal.style.display = 'flex';
      });
    });

    closeBtn.addEventListener('click', () => modal.style.display = 'none');
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.style.display = 'none';
    });
  }

}); // ✅ END DOMContentLoaded
