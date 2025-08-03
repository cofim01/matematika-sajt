// Responsive meni
function funkcijaPadajuciMeni() {
    var x = document.getElementById("meni");
    if (x.className === "meni-gornji") {
      x.className += " respozivnost";
    } else {
      x.className = "meni-gornji";
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Recenzije slider funkcionalnost
    let trenutnaRecenzija = 0;
    const recenzije = document.querySelectorAll('.recenzija');

    function prikaziRecenziju(index) {
        recenzije.forEach((el, i) => {
            el.classList.toggle('aktivna', i === index);
        });
    }

    function promeniRecenziju(smer) {
        trenutnaRecenzija = (trenutnaRecenzija + smer + recenzije.length) % recenzije.length;
        prikaziRecenziju(trenutnaRecenzija);
    }

    // Automatski menja svakih 7 sekundi
    if (recenzije.length > 0) {
        setInterval(() => promeniRecenziju(1), 7000);
        prikaziRecenziju(trenutnaRecenzija);
    }
    
    // Expose funkcija globalno za dugmad
    window.promeniRecenziju = promeniRecenziju;

    // Strelica gore funkcionalnost
    const strelicaGore = document.querySelector('.strelica-gore');
    
    if (strelicaGore) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                strelicaGore.classList.add('visible');
            } else {
                strelicaGore.classList.remove('visible');
            }
        });
    }

    // Smooth scroll za anchor linkove i strelicu gore
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Ako je samo # (strelica gore), skroluj na vrh
            if (href === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                // Inače skroluj do targeta
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Dodaj shadow na meni pri scroll
    const meniGornji = document.querySelector('.meni-gornji');
    if (meniGornji) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 50) {
                meniGornji.classList.add('scrolled');
            } else {
                meniGornji.classList.remove('scrolled');
            }
        });
    }

    // Zatvori mobilni meni kada se klikne na link
    const navLinkovi = document.querySelectorAll('.nav-linkovi a');
    navLinkovi.forEach(link => {
        link.addEventListener('click', function() {
            const meni = document.getElementById('meni');
            if (meni.classList.contains('respozivnost')) {
                meni.className = 'meni-gornji';
            }
        });
    });
});