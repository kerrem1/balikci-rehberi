// === TEMA ===
const temaBtn = document.getElementById('tema-btn');

function temaUygula(tema) {
  if (tema === 'dark') {
    document.body.classList.add('dark');
    if (temaBtn) temaBtn.textContent = 'Açık';
  } else {
    document.body.classList.remove('dark');
    if (temaBtn) temaBtn.textContent = 'Koyu';
  }
}

temaUygula(localStorage.getItem('tema') || 'light');

if (temaBtn) {
  temaBtn.addEventListener('click', function () {
    const yeniTema = document.body.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem('tema', yeniTema);
    temaUygula(yeniTema);
  });
}

// === İPUÇLARI ===
const ipuclari = [
  'Sabah erkenden veya akşam saatlerinde avlanın; balıklar bu saatlerde daha aktiftir.',
  'Mevsimine göre doğru yem seçin: ilkbaharda canlı yem, yazın yapay yem daha etkilidir.',
  'Dip balıkları için misinanızı yavaş ve sakin çekin; ani hareketler balığı kaçırır.',
  'Fırtınadan önce ve sonra balıklar daha fazla beslendiğinden avlanma verimi artar.',
  'Hava sıcaklığı yükseldiğinde balıklar derin sulara çekilir; derinliğinizi ayarlayın.',
  'Şeffaf misina kullanın; balıklar misinanın rengini fark edebilir.',
  'Kayalık ve deniz altı yapılarının yakını levrek ve kefal için ideal avlanma noktasıdır.',
];

let mevcutIpucu = Math.floor(Math.random() * ipuclari.length);

const ipucuMetni = document.getElementById('ipucu-metni');
const ipucuBtn   = document.getElementById('ipucu-btn');

if (ipucuMetni) {
  ipucuMetni.textContent = ipuclari[mevcutIpucu];
}

if (ipucuBtn) {
  ipucuBtn.addEventListener('click', function () {
    let yeni;
    do {
      yeni = Math.floor(Math.random() * ipuclari.length);
    } while (yeni === mevcutIpucu && ipuclari.length > 1);
    mevcutIpucu = yeni;
    ipucuMetni.style.opacity = '0';
    setTimeout(function () {
      ipucuMetni.textContent = ipuclari[mevcutIpucu];
      ipucuMetni.style.opacity = '1';
    }, 220);
  });
}

// === İLETİŞİM FORMU ===
const form = document.querySelector('.contact-form');

if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const ad     = document.getElementById('ad').value.trim();
    const soyad  = document.getElementById('soyad').value.trim();
    const eposta = document.getElementById('eposta').value.trim();
    const mesaj  = document.getElementById('mesaj').value.trim();

    const hata     = document.getElementById('form-hata');
    const basarili = document.getElementById('form-basarili');

    if (!ad || !soyad || !eposta || !mesaj) {
      hata.textContent = 'Lütfen tüm alanları doldurunuz.';
      hata.hidden = false;
      basarili.hidden = true;
      return;
    }

    hata.hidden = true;

    try {
      const res = await fetch('/api/iletisim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ ad, soyad, eposta, mesaj }),
      });

      if (res.ok) {
        form.reset();
        basarili.hidden = false;
      } else {
        hata.textContent = 'Bir hata oluştu, lütfen tekrar deneyin.';
        hata.hidden = false;
      }
    } catch {
      hata.textContent = 'Bağlantı hatası, lütfen tekrar deneyin.';
      hata.hidden = false;
    }
  });
}
