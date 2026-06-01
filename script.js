
// GLOBALNA VARIJABLA ZA KOŠARICU (koristi localStorage)
let kosarica = JSON.parse(localStorage.getItem('kosarica')) || [];

// 2. FUNKCIJE ZA KOŠARICU
function azurirajBrojac() {
    const el = document.getElementById('cartCount');
    if (el) {
        el.textContent = kosarica.reduce((s, i) => s + i.kolicina, 0);
    }
}

function dodaj(id, naziv, cijena) {
    const item = kosarica.find(x => x.id === id);
    if (item) {
        item.kolicina++;
    } else {
        kosarica.push({ id, naziv, cijena, kolicina: 1 });
    }
    localStorage.setItem('kosarica', JSON.stringify(kosarica));
    azurirajBrojac();
    alert(`${naziv} dodan u košaricu!`);
}

function obrisi(i) {
    kosarica.splice(i, 1);
    localStorage.setItem('kosarica', JSON.stringify(kosarica));
    prikaziKosaricu();
    azurirajBrojac();
}

function prikaziKosaricu() {
    const cont = document.getElementById('kosarica-items');
    if (!cont) return;
    if (kosarica.length === 0) {
        cont.innerHTML = '<p style="text-align:center;padding:3rem;font-size:1.3rem;color:#777;">Košarica je prazna. <a href="ponuda.html">Idi u ponudu →</a></p>';
        document.getElementById('ukupno').textContent = '0.00 €';
        return;
    }
    let html = '', ukupno = 0;
    kosarica.forEach((it, i) => {
        const iznos = it.cijena * it.kolicina;
        ukupno += iznos;
        html += `<div class="cart-item">
            <div><h3>${it.naziv}</h3><p>${it.cijena.toFixed(2)} € × ${it.kolicina} = ${iznos.toFixed(2)} €</p></div>
            <button class="delete-btn" onclick="obrisi(${i})">Obriši</button>
        </div>`;
    });
    cont.innerHTML = html;
    document.getElementById('ukupno').textContent = ukupno.toFixed(2) + ' €';
}

// ISPRAZNI KOŠARICU
function isprazniKosaricu() {
    if (confirm('Jeste li sigurni da želite isprazniti košaricu?')) {
        kosarica = [];
        localStorage.setItem('kosarica', JSON.stringify(kosarica));
        prikaziKosaricu();
        azurirajBrojac();
    }
}

// ZAVRŠI NARUDŽBU
function zavrsiNarudzbu() {
    if (kosarica.length === 0) {
        alert('Vaša košarica je prazna!');
        return;
    }
    alert('Hvala na narudžbi! Josip će vam se javiti u roku od 24h s detaljima plaćanja i dostave.');
    kosarica = [];
    localStorage.setItem('kosarica', JSON.stringify(kosarica));
    prikaziKosaricu();
    azurirajBrojac();
}

// GENERIRANJE PONUDE – svaki artikl ima sliku, opis i cijenu
if (document.getElementById('musko') || document.getElementById('zensko')) {
    const musko = [
        { id: 'm1', naziv: 'Classic bokserice plave', cijena: 19.90, slika: 'images/ponuda/m1.jpg', opis: 'Najudobnije bokserice od 100 % pamuka s elastičnim pojasom – klasika koja traje godinama' },
        { id: 'm2', naziv: 'Retro gaće bijele', cijena: 17.90, slika: 'images/ponuda/m2.jpg', opis: 'Tradicionalni model kakav su nosili naši očevi – vječna klasika' },
        { id: 'm3', naziv: 'Sportske bokserice crne', cijena: 24.90, slika: 'images/ponuda/m3.jpg', opis: 'Prozračne i brzosušeće – idealne za teretanu, trčanje i svakodnevnu aktivnost' },
        { id: 'm4', naziv: 'Hrvatska edicija', cijena: 29.90, slika: 'images/ponuda/m4.jpg', opis: 'Limitirana serija s pleterom i hrvatskim grbom – nosi ponosno!' }
    ];
    const zensko = [
        { id: 'z1', naziv: 'Brazilke crvene', cijena: 14.90, slika: 'images/ponuda/z1.jpg', opis: 'Seksepil i udobnost u jednom – savršen izbor za svaki dan' },
        { id: 'z2', naziv: 'Hipsterice nude', cijena: 12.90, slika: 'images/ponuda/z2.jpg', opis: 'Nevidljive ispod uske odjeće – tvoj tajni saveznik' },
        { id: 'z3', naziv: 'Tangice s printom', cijena: 11.90, slika: 'images/ponuda/z3.jpg', opis: 'Veseli printovi koji podižu raspoloženje već ujutro' },
        { id: 'z4', naziv: 'Pamučne visoki struk', cijena: 16.90, slika: 'images/ponuda/z4.jpg', opis: 'Visoki struk za potpunu udobnost i lagano oblikovanje' }
    ];

    function gen(arr, contId) {
        const cont = document.getElementById(contId);
        arr.forEach(p => {
            cont.innerHTML += `
                <div class="card">
                    <img src="${p.slika}" alt="${p.naziv}" onerror="this.src='https://placehold.co/400x500/e74c3c/fff?text=${encodeURIComponent(p.naziv)}'">
                    <div class="card-content">
                        <h3>${p.naziv}</h3>
                        <p class="opis">${p.opis}</p>
                        <p class="price">${p.cijena.toFixed(2)} €</p>
                        <button class="btn" onclick="dodaj('${p.id}','${p.naziv}',${p.cijena})">Dodaj u košaricu</button>
                    </div>
                </div>`;
        });
    }
    gen(musko, 'musko');
    gen(zensko, 'zensko');
}

// DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', document.body.classList.contains('dark'));
}
if (localStorage.getItem('darkMode') === 'true') document.body.classList.add('dark');

// INIT – učitaj sve pri pokretanju stranice
document.addEventListener('DOMContentLoaded', () => {
    azurirajBrojac();
    prikaziKosaricu();
});