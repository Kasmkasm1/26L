// Çalışma saatleri (Türkiye saati). Değiştirirseniz HTML'deki saatleri de güncelleyin.
const ACILIS = 9, KAPANIS = 23;

document.documentElement.classList.add('js');

// Mobil menü
const dugme = document.querySelector('.menu-ac');
const linkler = document.getElementById('linkler');
function menuAyarla(acik) {
  linkler.classList.toggle('acik', acik);
  dugme.setAttribute('aria-expanded', acik);
}
dugme.hidden = false;
dugme.addEventListener('click', () => menuAyarla(!linkler.classList.contains('acik')));
linkler.addEventListener('click', e => { if (e.target.closest('a')) menuAyarla(false); });
document.addEventListener('click', e => { if (!e.target.closest('header nav')) menuAyarla(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menuAyarla(false); });

// Menü filtresi (ürünler HTML'de kalır, arama motorları hepsini görür)
const filtre = document.querySelector('.filtre');
filtre.hidden = false;
filtre.addEventListener('click', e => {
  const secilen = e.target.closest('button');
  if (!secilen) return;
  filtre.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === secilen));
  document.querySelectorAll('.menu article').forEach(a => {
    a.hidden = secilen.dataset.k !== 'hepsi' && a.dataset.k !== secilen.dataset.k;
  });
});

// Açık / kapalı bilgisi
function durumGuncelle() {
  const saat = Number(new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Istanbul'
  }).format(new Date()));
  document.getElementById('durum').textContent = saat >= ACILIS && saat < KAPANIS
    ? `Şu an açığız, kapanış ${KAPANIS}.00`
    : `Şu an kapalıyız, açılış ${String(ACILIS).padStart(2, '0')}.00`;
}
durumGuncelle();
setInterval(durumGuncelle, 60000);

// Görünen bölümü üst menüde işaretle
const izleyici = new IntersectionObserver(girdiler => {
  girdiler.filter(g => g.isIntersecting).forEach(g => {
    linkler.querySelectorAll('a').forEach(a => {
      if (a.hash === '#' + g.target.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(s => izleyici.observe(s));
