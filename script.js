
'use strict';


const SITE_IMAGES = {
    loader: 'loader-car.jpg',          // Фото в загрузчике (вместо SVG машинки)
    teamFerrari: 'Scuderia Ferrari.jpg',     // Фото команды Ferrari
    teamRedBull: 'Red Bull Racing.jpg',      // Фото команды Red Bull
    teamMcLaren: 'McLAREN F1 TEAM.webp',    // Фото команды McLaren
    teamMercedes: 'Mercedes-AMG Petronas.webp', // Фото команды Mercedes
    fallback: 'https://images.unsplash.com/photo-1626073100002-a8e7f1bdc78d?auto=format&fit=crop&q=80&w=900'
};


const DEFAULT_CARS = [
    {
        id: 1,
        name: "Ferrari SF-24",
        year: 2024,
        team: "Scuderia Ferrari",
        driver: "Шарль Леклер / Карлос Сайнс",
        price: 15000000,
        category: "modern",
        img: "Ferrari SF-24.webp",
        video: "v3y_p9nCa9g",
        desc: "Флагманский болид Scuderia Ferrari сезона 2024. Революционная аэродинамика, гибридная силовая установка 1000+ л.с. Полная гоночная документация FIA, сертифицировано для показательных заездов.",
        specs: ["1000+ л.с.", "340+ км/ч", "0–100 за 2.6 сек", "V6 турбо-гибрид", "Вес 798 кг", "Шины Pirelli P Zero"]
    },
    {
        id: 2,
        name: "Red Bull RB20",
        year: 2024,
        team: "Red Bull Racing",
        driver: "Макс Ферстаппен / Серхио Перес",
        price: 18000000,
        category: "modern",
        img: "Red Bull RB20.webp",
        video: "v3y_p9nCa9g",
        desc: "Чемпионский болид двух сезонов подряд. Передовые технологии граунд-эффекта, адаптивная аэродинамика. Один из самых технологически совершенных болидов в истории F1.",
        specs: ["1050+ л.с.", "350+ км/ч", "0–100 за 2.4 сек", "V6 Honda RBPTH002", "Вес 798 кг", "Коробка передач: 8-ст."]
    },
    {
        id: 3,
        name: "McLaren MCL38",
        year: 2024,
        team: "McLaren F1 Team",
        driver: "Ланс Норрис / Оскар Пиастри",
        price: 14000000,
        category: "modern",
        img: "McLaren MCL38.webp",
        video: "v3y_p9nCa9g",
        desc: "Папайя-оранжевый претендент на чемпионство. MCL38 стал одним из самых быстрых болидов второй половины сезона 2024. Ланс Норрис — главный конкурент Ферстаппена.",
        specs: ["1000 л.с.", "340 км/ч", "0–100 за 2.6 сек", "V6 Mercedes", "Вес 798 кг", "Папайя-ливрея"]
    },
    {
        id: 4,
        name: "Mercedes W15",
        year: 2024,
        team: "Mercedes-AMG Petronas",
        driver: "Льюис Хэмилтон / Джордж Расселл",
        price: 16500000,
        category: "modern",
        img: "Mercedes W15.webp",
        video: "v3y_p9nCa9g",
        desc: "Последний болид Льюиса Хэмилтона в составе Mercedes. W15 — переходная модель перед уходом 7-кратного чемпиона в Ferrari. Историческая ценность обеспечена.",
        specs: ["1000 л.с.", "340 км/ч", "0–100 за 2.5 сек", "V6 Mercedes PU106", "Вес 798 кг", "Серебряная стрела"]
    },
    {
        id: 5,
        name: "Ferrari F2004",
        year: 2004,
        team: "Scuderia Ferrari",
        driver: "Михаэль Шумахер",
        price: 45000000,
        category: "classic",
        img: "Ferrari F2004.webp",
        video: "nM3P5VKcLTo",
        desc: "Легендарный F2004 — болид, на котором Михаэль Шумахер выиграл 5-й подряд чемпионат. 148 очков в сезоне, 15 побед из 18 гонок. Самый доминирующий болид эпохи V10.",
        specs: ["900 л.с.", "360 км/ч", "V10 3.0L Ferrari", "5-ст. полуавтомат", "Вес 600 кг", "Сезон 2004: 15/18 побед"]
    },
    {
        id: 6,
        name: "McLaren MP4/4",
        year: 1988,
        team: "McLaren-Honda",
        driver: "Айртон Сенна / Ален Прост",
        price: 80000000,
        category: "classic",
        img: "McLaren MP4.4.webp",
        video: "TDuL4Hl2sC4",
        desc: "Величайший болид в истории Formula 1. Сезон 1988: 15 из 16 гонок выиграны, 15 поулов. Сенна vs Прост — самое легендарное противостояние в автоспорте. Коллекционная ценность несравнима.",
        specs: ["685 л.с.", "320 км/ч", "V6 1.5L Honda RA168E", "Вес 540 кг", "15/16 побед в сезоне", "Рекорд: 15 поулов"]
    },
    {
        id: 7,
        name: "Williams FW14B",
        year: 1992,
        team: "Williams-Renault",
        driver: "Найджел Мэнселл",
        price: 38000000,
        category: "classic",
        img: "Williams FW14B.webp",
        video: "",
        desc: "Болид сезона 1992 с революционной активной подвеской. Найджел Мэнселл выиграл 9 гонок из 16, установив рекорд побед. Первый болид с электронными системами помощи пилоту.",
        specs: ["780 л.с.", "340 км/ч", "V10 3.5L Renault RS4", "Активная подвеска", "Вес 505 кг", "9 побед / 1992"]
    },
    {
        id: 8,
        name: "Ferrari SF-21 Шоу-кар",
        year: 2021,
        team: "Scuderia Ferrari",
        driver: "Карлос Сайнс",
        price: 4500000,
        category: "showcase",
        img: "Ferrari SF-21 Шоу-кар.webp",
        video: "",
        desc: "Шоу-кар Ferrari SF-21 — идеален для выставок, галерей и частных коллекций. Идентичен гоночной ливрее, без гоночных компонентов. Сертификат подлинности Ferrari.",
        specs: ["Не ездовой", "Музейное состояние", "Оригинальная ливрея", "Алюминий + карбон", "Сертификат Феррари", "С подставкой"]
    }
];


const TRACKS = [
    {
        id: 1,
        num: "01",
        name: "Circuit de Monaco",
        city: "Монте-Карло, Монако",
        flag: "🇲🇨",
        img: "🇲🇨 Монте-Карло, Монако.webp",
        video: "5s7PFVSvMmE",
        length: "3.337 км",
        turns: "19 поворотов",
        drs: "1 зона DRS",
        firstGP: "1950",
        lapRecord: "1:12.909 — Льюис Хэмилтон (2021)",
        capacity: "37,000 зрителей",
        desc: "Самая престижная трасса в мире Formula 1. Узкие улочки Монте-Карло не прощают ни единой ошибки. Здесь проводятся гонки с 1929 года. Победить в Монако — высший статус для любого пилота. Трасса практически не изменилась за 70 лет.",
        winners: ["Айртон Сенна — 6 побед", "Грэм Хилл — 5 побед", "Михаэль Шумахер — 5 побед", "Льюис Хэмилтон — 3 победы"],
        notable: "Единственная городская трасса с 1929 года. Самая медленная средняя скорость в календаре (163 км/ч). Трасса, где квалификация решает всё.",
        gps: ["Гран-При Монако", "Исторический Гран-При Монако"]
    },
    {
        id: 2,
        num: "02",
        name: "Silverstone Circuit",
        city: "Нортгемптоншир, Великобритания",
        flag: "🇬🇧",
        img: "🇬🇧 Нортгемптоншир, Великобритания.webp",
        video: "GtVdQJVrOkg",
        length: "5.891 км",
        turns: "18 поворотов",
        drs: "2 зоны DRS",
        firstGP: "1950",
        lapRecord: "1:27.097 — Макс Ферстаппен (2020)",
        capacity: "150,000 зрителей",
        desc: "Бывший военный аэродром, ставший храмом автоспорта. Silverstone принял первый чемпионат мира F1 в истории в 1950 году. Высокоскоростные поворота Копс и Мэггот-Бекетт-Чапель — одни из самых требовательных в F1.",
        winners: ["Льюис Хэмилтон — 8 побед", "Ален Прост — 5 побед", "Найджел Мэнселл — 4 победы", "Айртон Сенна — 4 победы"],
        notable: "Место первой гонки чемпионата мира F1 (13 мая 1950). Самая посещаемая гонка в мире — до 400,000 зрителей за уикенд.",
        gps: ["Формула 1 70 лет", "Британский Гран-При", "Гран-При 70-летия F1"]
    },
    {
        id: 3,
        num: "03",
        name: "Autodromo di Monza",
        city: "Монца, Ломбардия, Италия",
        flag: "🇮🇹",
        img: "🇮🇹 Монца, Ломбардия, Италия.webp",
        video: "kXcAVtXtMRE",
        length: "5.793 км",
        turns: "11 поворотов",
        drs: "2 зоны DRS",
        firstGP: "1950",
        lapRecord: "1:21.046 — Рубенс Баррикелло (2004)",
        capacity: "113,000 зрителей",
        desc: "«Королева скорости» — самая быстрая трасса в календаре F1. Средняя скорость превышает 255 км/ч. В королевском парке Монзы расположен один из старейших автодромов мира, работающий с 1922 года.",
        winners: ["Льюис Хэмилтон — 5 побед", "Михаэль Шумахер — 5 побед", "Нельсон Пике — 3 победы", "Себастьян Феттель — 4 победы"],
        notable: "Самая высокая средняя скорость в F1. Тифози — самые горячие болельщики в мире. В 1978 году здесь трагически погиб Ронни Петерсон.",
        gps: ["Итальянский Гран-При", "Гран-При Монцы"]
    },
    {
        id: 4,
        num: "04",
        name: "Suzuka Circuit",
        city: "Сузука, Миэ, Япония",
        flag: "🇯🇵",
        img: "🇯🇵 Сузука, Миэ, Япония.webp",
        video: "qpXAR3JIF_g",
        length: "5.807 км",
        turns: "18 поворотов",
        drs: "2 зоны DRS",
        firstGP: "1987",
        lapRecord: "1:30.983 — Льюис Хэмилтон (2019)",
        capacity: "155,000 зрителей",
        desc: "Уникальная трасса в форме восьмёрки — единственная такая в F1. Спиральный поворот 130R и S-образные Эсси — визитная карточка Сузуки. Именно здесь решались чемпионаты в эпоху Сенна vs Прост.",
        winners: ["Михаэль Шумахер — 6 побед", "Айртон Сенна — 5 побед", "Макс Ферстаппен — 3 победы", "Льюис Хэмилтон — 4 победы"],
        notable: "Любимая трасса пилотов. Здесь Сенна и Прост столкнулись в 1989 и 1990 годах. Трасса в форме восьмёрки — единственная такая в истории F1.",
        gps: ["Японский Гран-При", "Гран-При Сузуки"]
    },
    {
        id: 5,
        num: "05",
        name: "Spa-Francorchamps",
        city: "Арденны, Бельгия",
        flag: "🇧🇪",
        img: "🇧🇪 Арденны, Бельгия.webp",
        video: "n22Vf5rXKAM",
        length: "7.004 км",
        turns: "19 поворотов",
        drs: "2 зоны DRS",
        firstGP: "1950",
        lapRecord: "1:41.252 — Вальтери Боттас (2018)",
        capacity: "70,000 зрителей",
        desc: "Самая живописная и опасная трасса в мире. Ель-Ру — один из самых знаменитых поворотов в автоспорте. Погода меняется каждые 15 минут — одна часть трассы под дождём, другая — под солнцем. Арденские леса создают уникальную атмосферу.",
        winners: ["Михаэль Шумахер — 6 побед", "Айртон Сенна — 5 побед", "Льюис Хэмилтон — 4 победы", "Макс Ферстаппен — 3 победы"],
        notable: "Любимая трасса большинства пилотов. Поворот Ель-Ру — один из самых скоростных в F1. Самая длинная трасса в современном календаре.",
        gps: ["Бельгийский Гран-При", "Гран-При Спа"]
    }
];


const DEFAULT_PAYMENT = {
    bank: "CHASE LUXURY BANK",
    swift: "APEXGLOBAL44",
    iban: "US77 9000 1234 5678 9000",
    receiver: "APEX LEGACY LLC",
    currency: "USD",
    address: "270 Park Ave, New York, NY 10017",
    notes: "Оплата за болид Formula 1 согласно договору купли-продажи"
};


const RATES = {
    EUR: 0.924,
    GBP: 0.787,
    RUB: 90.2,
    UZS: 12650,
    AED: 3.672,
    CHF: 0.899,
    JPY: 149.8,
    CNY: 7.23,
    KZT: 452.3,
    TRY: 32.1
};
const RATE_SYMBOLS = {
    EUR: "€", GBP: "£", RUB: "₽", UZS: "сум", AED: "د.إ",
    CHF: "CHF ", JPY: "¥", CNY: "¥", KZT: "₸", TRY: "₺"
};



function getCarData() {
    try {
        const d = localStorage.getItem('apexCars');
        return d ? JSON.parse(d) : JSON.parse(JSON.stringify(DEFAULT_CARS));
    } catch { return JSON.parse(JSON.stringify(DEFAULT_CARS)); }
}
function saveCarData(cars) {
    localStorage.setItem('apexCars', JSON.stringify(cars));
}
function getPaymentData() {
    try {
        const d = localStorage.getItem('apexPayment');
        return d ? JSON.parse(d) : { ...DEFAULT_PAYMENT };
    } catch { return { ...DEFAULT_PAYMENT }; }
}
function savePaymentData(p) {
    localStorage.setItem('apexPayment', JSON.stringify(p));
}
function getEditingId() { return window.__editingCarId ?? null; }
function setEditingId(id) { window.__editingCarId = id; }



(function initLoader() {
    const loader = document.getElementById('loader');
    const bar = document.getElementById('loaderBar');
    if (!loader) return;

   
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 12 + 4;
        if (progress >= 100) { progress = 100; clearInterval(interval); }
        bar.style.width = progress + '%';
    }, 80);

    
    window.addEventListener('load', () => {
        setTimeout(() => {
            clearInterval(interval);
            bar.style.width = '100%';
            setTimeout(() => {
                loader.classList.add('hide');
               
                
                startCounters();
                
                
                observeReveal();
            }, 400);
        }, 2800);
    });

   
    
    setTimeout(() => {
        loader.classList.add('hide');
        startCounters();
        observeReveal();
    }, 5000);
})();



window.addEventListener('scroll', () => {
    const h = document.getElementById('site-header');
    h.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });



const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
if (burger && mobileNav) {
    burger.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
}



function startCounters() {
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.ceil(target / 50);
        const t = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(t); }
            el.textContent = current + '+';
        }, 30);
    });
}



function observeReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add('visible'), i * 80);
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    items.forEach(el => io.observe(el));
}



function formatPrice(n) {
    return '$' + Number(n).toLocaleString('en-US');
}

function renderCatalog(filter = 'all') {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    const cars = getCarData();
    const filtered = filter === 'all' ? cars : cars.filter(c => c.category === filter);

    if (!filtered.length) {
        grid.innerHTML = '<p style="color:var(--gray);font-family:var(--ff-mono);font-size:0.85rem;padding:40px 0">В этой категории пока нет болидов.</p>';
        return;
    }

    grid.innerHTML = filtered.map(car => {
        const badgeClass = car.category === 'classic' ? 'classic' : car.category === 'showcase' ? 'showcase' : '';
        const badgeText = car.category === 'classic' ? 'КЛАССИКА' : car.category === 'showcase' ? 'ШОУ-КАР' : 'СОВРЕМЕННЫЙ';
        const specsHtml = (car.specs || []).slice(0, 3).map(s => `<span class="spec-tag">${s}</span>`).join('');
        const videoBtn = car.video ? `<button class="car-video-btn" onclick="openCarVideo('${car.id}',event)" title="Смотреть видео">▶</button>` : '';
        const imgSrc = car.img || SITE_IMAGES.fallback;
        return `
        <div class="car-card reveal" data-category="${car.category}" data-id="${car.id}">
            <div class="car-img-box">
                <img src="${imgSrc}" 
                     alt="${car.name}" loading="lazy"
                     onerror="this.src='${SITE_IMAGES.fallback}'">
                <span class="car-badge ${badgeClass}">${badgeText}</span>
                ${videoBtn}
            </div>
            <div class="car-body">
                <div class="car-meta">
                    <span class="car-team">${car.team}</span>
                    <span class="car-year">${car.year}</span>
                </div>
                <h3>${car.name}</h3>
                <p>${car.desc || ''}</p>
                <div class="car-specs-mini">${specsHtml}</div>
                <div class="car-footer">
                    <span class="car-price">${formatPrice(car.price)}</span>
                    <button class="car-cta" onclick="openCarModal(${car.id})">ПОДРОБНЕЕ →</button>
                </div>
            </div>
        </div>`;
    }).join('');


    
    setTimeout(observeReveal, 50);
}



document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCatalog(btn.dataset.filter);
    });
});



function openCarVideo(carId, e) {
    if (e) e.stopPropagation();
    const cars = getCarData();
    const car = cars.find(c => String(c.id) === String(carId));
    if (!car || !car.video) return;
    openCarModal(carId, true);
}
window.openCarVideo = openCarVideo;



function openCarModal(id, autoPlayVideo = false) {
    const cars = getCarData();
    const car = cars.find(c => String(c.id) === String(id));
    if (!car) return;

    const specsHtml = (car.specs || []).map(s => `<li>${s}</li>`).join('');
    const videoSection = car.video ? `
        <div class="car-modal-video">
            <div class="cms-title">▸ ВИДЕО БОЛИДА</div>
            <div class="video-embed-wrap" id="videoWrap_${id}">
                ${autoPlayVideo
            ? `<iframe src="https://www.youtube.com/embed/${car.video}?autoplay=1&rel=0" allowfullscreen allow="autoplay"></iframe>`
            : `<div class="video-placeholder" onclick="loadVideo('${car.video}','videoWrap_${id}')">
                        <div class="video-play-icon">▶</div>
                        <span>НАЖМИТЕ ДЛЯ ПРОСМОТРА</span>
                    </div>`
        }
            </div>
        </div>` : '';

    document.getElementById('carModalContent').innerHTML = `
        <div class="car-modal-inner">
            <div class="car-modal-hero">
                <img src="${car.img}" alt="${car.name}"
                     onerror="this.src='https://images.unsplash.com/photo-1626073100002-a8e7f1bdc78d?auto=format&fit=crop&q=80&w=900'">
                <div class="car-modal-hero-overlay"></div>
                <div class="car-modal-title-wrap">
                    <h2>${car.name}</h2>
                    <span>${car.team} • ${car.year} • ${car.driver}</span>
                </div>
            </div>
            <div class="car-modal-body">
                <div>
                    <p class="car-modal-desc">${car.desc}</p>
                    <div class="price-box" style="margin-bottom:20px">ЦЕНА: ${formatPrice(car.price)} USD</div>
                </div>
                <div class="car-modal-specs">
                    <div class="cms-title">▸ ХАРАКТЕРИСТИКИ</div>
                    <ul class="cms-list">${specsHtml}</ul>
                </div>
            </div>
            ${videoSection}
        </div>`;

    openModal('modal-car');
}
window.openCarModal = openCarModal;

function loadVideo(videoId, wrapId) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;
    wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" allowfullscreen allow="autoplay"></iframe>`;
}
window.loadVideo = loadVideo;



function renderTracks() {
    const wrap = document.getElementById('tracksWrap');
    if (!wrap) return;
    wrap.innerHTML = TRACKS.map(t => `
        <div class="track-block reveal" onclick="openTrackModal(${t.id})">
            <div class="track-num">${t.num}</div>
            <div class="track-info">
                <div class="track-country">${t.flag} ${t.city}</div>
                <h3>${t.name}</h3>
                <p>${t.desc.substring(0, 160)}...</p>
                <div class="track-data-row">
                    <div class="td"><strong>${t.length}</strong>ДЛИНА</div>
                    <div class="td"><strong>${t.turns}</strong>КОНФИГУРАЦИЯ</div>
                    <div class="td"><strong>${t.firstGP}</strong>ПЕРВЫЙ ГП</div>
                    <div class="td"><strong>${t.capacity}</strong>ВМЕСТИМОСТЬ</div>
                </div>
            </div>
            <div class="track-img-side">
                <img src="${t.img}" alt="${t.name}" loading="lazy">
                <button class="track-more-btn">ПОДРОБНЕЕ →</button>
            </div>
        </div>`).join('');
    setTimeout(observeReveal, 50);
}



function openTrackModal(id) {
    const t = TRACKS.find(x => x.id === id);
    if (!t) return;

    const winnersHtml = t.winners.map(w => `<span class="winner-tag">🏆 ${w}</span>`).join('');
    const videoSection = t.video ? `
        <div style="margin-top:20px">
            <div class="track-modal-video-title">▸ ВИДЕО ТРАССЫ</div>
            <div class="video-embed-wrap" id="trackVideoWrap_${id}">
                <div class="video-placeholder" onclick="loadVideo('${t.video}','trackVideoWrap_${id}')">
                    <div class="video-play-icon">▶</div>
                    <span>НАЖМИТЕ ДЛЯ ПРОСМОТРА</span>
                </div>
            </div>
        </div>` : '';

    document.getElementById('trackModalContent').innerHTML = `
        <div>
            <div class="track-modal-hero">
                <img src="${t.img}" alt="${t.name}"
                     onerror="this.src='https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&q=80&w=900'">
                <div class="track-modal-hero-overlay"></div>
                <div class="track-modal-head">
                    <span>${t.flag} ${t.city}</span>
                    <h2>${t.name}</h2>
                </div>
            </div>
            <div class="track-modal-stats">
                <div class="tms"><span>ДЛИНА</span><strong>${t.length}</strong></div>
                <div class="tms"><span>ПОВОРОТЫ</span><strong>${t.turns}</strong></div>
                <div class="tms"><span>ПЕРВЫЙ ГП</span><strong>${t.firstGP}</strong></div>
                <div class="tms"><span>ВМЕСТИМОСТЬ</span><strong>${t.capacity}</strong></div>
            </div>
            <p class="track-modal-desc">${t.desc}</p>
            <p class="track-modal-desc" style="font-style:italic;color:var(--gold);font-size:0.85rem">${t.notable}</p>
            <div class="track-modal-winners">
                <h5>▸ ЛЕГЕНДЫ ТРАССЫ</h5>
                <div class="winners-list">${winnersHtml}</div>
            </div>
            <div class="track-modal-stats" style="margin-top:0">
                <div class="tms"><span>РЕКОРД КРУГА</span><strong style="font-size:0.9rem">${t.lapRecord.split('—')[0]}</strong></div>
                <div class="tms"><span>УСТАНОВИЛ</span><strong style="font-size:0.9rem">${t.lapRecord.split('—')[1] || '—'}</strong></div>
                <div class="tms"><span>DRS ЗОНЫ</span><strong>${t.drs}</strong></div>
                <div class="tms"><span>ГОНКИ</span><strong>${t.gps.join(', ')}</strong></div>
            </div>
            ${videoSection}
        </div>`;

    openModal('modal-track');
}
window.openTrackModal = openTrackModal;



document.getElementById('convBtn')?.addEventListener('click', () => {
    const usd = parseFloat(document.getElementById('convUSD').value);
    const cur = document.getElementById('convCurrency').value;
    const box = document.getElementById('convResultBox');
    const resEl = document.getElementById('convResult');
    const rateEl = document.getElementById('convRateInfo');
    if (isNaN(usd) || usd <= 0) { showToast('Введите корректную сумму в USD'); return; }
    const rate = RATES[cur] || 1;
    const result = usd * rate;
    const sym = RATE_SYMBOLS[cur] || cur + ' ';
    const fmt = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
    resEl.textContent = sym + fmt.format(result);
    rateEl.textContent = `1 USD = ${rate} ${cur}  •  ${formatPrice(usd)} = ${sym + fmt.format(result)}`;
    box.style.display = 'block';
    box.style.animation = 'none';
    requestAnimationFrame(() => { box.style.animation = ''; });
});



document.getElementById('convSwap')?.addEventListener('click', () => {
    document.getElementById('convBtn').click();
});



document.getElementById('convUSD')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('convBtn').click();
});



function openModal(id) {
    document.getElementById(id)?.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal(id) {
    document.getElementById(id)?.classList.remove('open');
   
    
    if (!document.querySelector('.modal-overlay.open')) {
        document.body.style.overflow = '';
    }
}



document.addEventListener('click', e => {
    const btn = e.target.closest('[data-close]');
    if (btn) closeModal(btn.dataset.close);
   
    
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('open');
        if (!document.querySelector('.modal-overlay.open')) document.body.style.overflow = '';
    }
});



document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
        document.body.style.overflow = '';
    }
});



document.getElementById('admin-trigger')?.addEventListener('click', e => {
    e.preventDefault();
    openModal('modal-admin-login');
    setTimeout(() => document.getElementById('adminLogin')?.focus(), 300);
});



document.getElementById('pay-trigger')?.addEventListener('click', e => {
    e.preventDefault();
    renderPublicPayment();
    openModal('modal-payment');
});



document.getElementById('adminSubmitBtn')?.addEventListener('click', doAdminLogin);
document.getElementById('adminPass')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') doAdminLogin();
});

function doAdminLogin() {
    const login = document.getElementById('adminLogin').value.trim();
    const pass = document.getElementById('adminPass').value.trim();
    const errEl = document.getElementById('adminError');
    if (login === 'admin' && pass === '12345678') {
        errEl.style.display = 'none';
        closeModal('modal-admin-login');
        document.getElementById('adminLogin').value = '';
        document.getElementById('adminPass').value = '';
        openAdminDashboard();
    } else {
        errEl.style.display = 'block';
        document.getElementById('adminPass').value = '';
        document.getElementById('adminPass').focus();
    }
}



function openAdminDashboard() {
    openModal('modal-admin-dash');
    activateDashTab('tab-catalog');
    renderAdminCarList();
    renderPaymentEdit();
    renderStats();
}



document.getElementById('dashTabs')?.addEventListener('click', e => {
    const btn = e.target.closest('.dash-tab');
    if (!btn) return;
    document.querySelectorAll('.dash-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activateDashTab(btn.dataset.tab);
});

function activateDashTab(tabId) {
    document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(tabId)?.classList.add('active');
    if (tabId === 'tab-stats') renderStats();
}



function renderAdminCarList() {
    const list = document.getElementById('adminCarsList');
    if (!list) return;
    const cars = getCarData();
    if (!cars.length) {
        list.innerHTML = '<p style="color:var(--gray);font-family:var(--ff-mono);font-size:0.8rem">Каталог пуст. Добавьте первый болид.</p>';
        return;
    }
    list.innerHTML = cars.map(c => `
        <div class="admin-car-row">
            <img class="admin-car-img" src="${c.img || ''}" alt="${c.name}"
                 onerror="this.src='https://images.unsplash.com/photo-1626073100002-a8e7f1bdc78d?auto=format&fit=crop&q=80&w=200'">
            <div class="admin-car-name">${c.name} <span style="font-family:var(--ff-mono);font-size:0.7rem;color:var(--gray);">${c.year}</span></div>
            <div class="admin-car-meta">${c.team}<br><span>${c.driver || '—'}</span></div>
            <div class="admin-car-price">${formatPrice(c.price)}</div>
            <div class="admin-car-btns">
                <button class="btn-edit" onclick="startEditCar(${c.id})">✎ ИЗМЕНИТЬ</button>
                <button class="btn-del"  onclick="deleteCar(${c.id})">✕ УДАЛИТЬ</button>
            </div>
        </div>`).join('');
}



document.getElementById('addCarBtn')?.addEventListener('click', () => {
    setEditingId(null);
    clearCarForm();
    document.getElementById('carFormTitle').textContent = 'НОВЫЙ БОЛИД';
    document.getElementById('carEditForm').style.display = 'block';
    document.getElementById('carEditForm').scrollIntoView({ behavior: 'smooth' });
});



document.getElementById('cancelCarBtn')?.addEventListener('click', () => {
    document.getElementById('carEditForm').style.display = 'none';
    setEditingId(null);
});



document.getElementById('saveCarBtn')?.addEventListener('click', () => {
    const name = document.getElementById('cf-name').value.trim();
    const year = parseInt(document.getElementById('cf-year').value, 10);
    const team = document.getElementById('cf-team').value.trim();
    const price = parseFloat(document.getElementById('cf-price').value);
    if (!name || !year || !team || !price) {
        showToast('Заполните обязательные поля (*)');
        return;
    }
    const cars = getCarData();
    const editId = getEditingId();
    const carData = {
        name, year, team,
        driver: document.getElementById('cf-driver').value.trim(),
        price,
        category: document.getElementById('cf-cat').value,
        img: document.getElementById('cf-img').value.trim(),
        video: document.getElementById('cf-video').value.trim(),
        desc: document.getElementById('cf-desc').value.trim(),
        specs: document.getElementById('cf-specs').value.split(',').map(s => s.trim()).filter(Boolean)
    };
    if (editId !== null) {
        const idx = cars.findIndex(c => c.id === editId);
        if (idx !== -1) { cars[idx] = { ...cars[idx], ...carData }; }
    } else {
        const newId = cars.length ? Math.max(...cars.map(c => c.id)) + 1 : 1;
        cars.push({ id: newId, ...carData });
    }
    saveCarData(cars);
    renderAdminCarList();
    renderCatalog();
    renderStats();
    document.getElementById('carEditForm').style.display = 'none';
    setEditingId(null);
    showToast(editId !== null ? '✓ Болид обновлён' : '✓ Болид добавлен в каталог');
});

function startEditCar(id) {
    const cars = getCarData();
    const car = cars.find(c => c.id === id);
    if (!car) return;
    setEditingId(id);
    document.getElementById('cf-name').value = car.name || '';
    document.getElementById('cf-year').value = car.year || '';
    document.getElementById('cf-team').value = car.team || '';
    document.getElementById('cf-driver').value = car.driver || '';
    document.getElementById('cf-price').value = car.price || '';
    document.getElementById('cf-cat').value = car.category || 'modern';
    document.getElementById('cf-img').value = car.img || '';
    document.getElementById('cf-video').value = car.video || '';
    document.getElementById('cf-desc').value = car.desc || '';
    document.getElementById('cf-specs').value = (car.specs || []).join(', ');
    document.getElementById('carFormTitle').textContent = 'РЕДАКТИРОВАТЬ: ' + car.name.toUpperCase();
    document.getElementById('carEditForm').style.display = 'block';
    document.getElementById('carEditForm').scrollIntoView({ behavior: 'smooth' });
}
window.startEditCar = startEditCar;

function deleteCar(id) {
    if (!confirm('Вы уверены, что хотите удалить этот болид из каталога?')) return;
    const cars = getCarData().filter(c => c.id !== id);
    saveCarData(cars);
    renderAdminCarList();
    renderCatalog();
    renderStats();
    showToast('✓ Болид удалён из каталога');
}
window.deleteCar = deleteCar;

function clearCarForm() {
    ['cf-name', 'cf-year', 'cf-team', 'cf-driver', 'cf-price', 'cf-img', 'cf-video', 'cf-desc', 'cf-specs']
        .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    const catEl = document.getElementById('cf-cat');
    if (catEl) catEl.value = 'modern';
}



function renderPaymentEdit() {
    const p = getPaymentData();
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    set('p-bank', p.bank);
    set('p-swift', p.swift);
    set('p-iban', p.iban);
    set('p-receiver', p.receiver);
    set('p-currency', p.currency);
    set('p-addr', p.address);
    set('p-notes', p.notes);
    renderPaymentPreview(p);
}

function renderPaymentPreview(p) {
    const el = document.getElementById('paymentPreview');
    if (!el) return;
    el.innerHTML = `
        <div class="bank-item"><span>ВАЛЮТА</span><strong>${p.currency} — ${p.currency === 'USD' ? 'Доллар США ($)' : p.currency === 'EUR' ? 'Евро (€)' : 'Фунт стерлингов (£)'}</strong></div>
        <div class="bank-item"><span>БАНК</span><strong>${p.bank}</strong></div>
        <div class="bank-item"><span>SWIFT / BIC</span><strong>${p.swift}</strong></div>
        <div class="bank-item"><span>IBAN</span><strong>${p.iban}</strong></div>
        <div class="bank-item"><span>ПОЛУЧАТЕЛЬ</span><strong>${p.receiver}</strong></div>
        <div class="bank-item"><span>АДРЕС БАНКА</span><strong>${p.address}</strong></div>`;
}

document.getElementById('savePayBtn')?.addEventListener('click', () => {
    const get = id => document.getElementById(id)?.value.trim() || '';
    const p = {
        bank: get('p-bank'),
        swift: get('p-swift'),
        iban: get('p-iban'),
        receiver: get('p-receiver'),
        currency: get('p-currency'),
        address: get('p-addr'),
        notes: get('p-notes')
    };
    if (!p.bank || !p.swift || !p.iban) { showToast('Заполните основные поля реквизитов'); return; }
    savePaymentData(p);
    renderPaymentPreview(p);
    showToast('✓ Реквизиты сохранены');
});



['p-bank', 'p-swift', 'p-iban', 'p-receiver', 'p-currency', 'p-addr'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
        const get = i => document.getElementById(i)?.value.trim() || '';
        renderPaymentPreview({
            bank: get('p-bank'),
            swift: get('p-swift'), iban: get('p-iban'),
            receiver: get('p-receiver'), currency: get('p-currency'),
            address: get('p-addr')
        });
    });
});



document.getElementById('cf-img-file')?.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        const base64 = e.target.result;
        document.getElementById('cf-img').value = base64;
        const preview = document.getElementById('cf-img-preview');
        const previewImg = document.getElementById('cf-img-preview-img');
        previewImg.src = base64;
        preview.style.display = 'flex';
    };
    reader.readAsDataURL(file);
});

function clearImgPreview() {
    document.getElementById('cf-img').value = '';
    document.getElementById('cf-img-file').value = '';
    document.getElementById('cf-img-preview').style.display = 'none';
    document.getElementById('cf-img-preview-img').src = '';
}
window.clearImgPreview = clearImgPreview;



document.getElementById('cf-img')?.addEventListener('input', function () {
    const val = this.value.trim();
    const preview = document.getElementById('cf-img-preview');
    const previewImg = document.getElementById('cf-img-preview-img');
    if (val && (val.startsWith('http') || val.startsWith('data:'))) {
        previewImg.src = val;
        preview.style.display = 'flex';
    } else {
        preview.style.display = 'none';
    }
});

function renderPublicPayment() {
    const p = getPaymentData();
    const el = document.getElementById('publicPaymentGrid');
    if (!el) return;
    el.innerHTML = `
        <div class="bank-item"><span>ВАЛЮТА</span><strong>${p.currency} — ${p.currency === 'USD' ? 'Доллар США' : p.currency}</strong></div>
        <div class="bank-item"><span>БАНК</span><strong>${p.bank}</strong></div>
        <div class="bank-item"><span>SWIFT / BIC</span><strong>${p.swift}</strong></div>
        <div class="bank-item"><span>IBAN</span><strong>${p.iban}</strong></div>
        <div class="bank-item"><span>ПОЛУЧАТЕЛЬ</span><strong>${p.receiver}</strong></div>
        <div class="bank-item"><span>АДРЕС БАНКА</span><strong>${p.address}</strong></div>`;
}



function renderStats() {
    const dash = document.getElementById('statsDashboard');
    if (!dash) return;
    const cars = getCarData();
    const modern = cars.filter(c => c.category === 'modern').length;
    const classic = cars.filter(c => c.category === 'classic').length;
    const showcase = cars.filter(c => c.category === 'showcase').length;
    const total = cars.reduce((s, c) => s + Number(c.price || 0), 0);
    const avg = cars.length ? Math.round(total / cars.length) : 0;
    dash.innerHTML = `
        <div class="stat-card-dash"><span>ВСЕГО БОЛИДОВ</span><strong>${cars.length}</strong></div>
        <div class="stat-card-dash"><span>СОВРЕМЕННЫЕ (2020+)</span><strong>${modern}</strong></div>
        <div class="stat-card-dash"><span>КЛАССИКА</span><strong>${classic}</strong></div>
        <div class="stat-card-dash"><span>ШОУ-КАРЫ</span><strong>${showcase}</strong></div>
        <div class="stat-card-dash"><span>ОБЩАЯ СТОИМОСТЬ</span><strong style="font-size:1.8rem">${formatPrice(total)}</strong></div>
        <div class="stat-card-dash"><span>СРЕДНЯЯ ЦЕНА</span><strong style="font-size:1.8rem">${formatPrice(avg)}</strong></div>`;
}



document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✓ Ваш запрос отправлен. Мы свяжемся в течение 24 часов.');
    e.target.reset();
});



function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 3500);
}



document.addEventListener('DOMContentLoaded', () => {
  
    if (!localStorage.getItem('apexCars')) {
        saveCarData(DEFAULT_CARS);
    }
    renderCatalog();
    renderTracks();

    
    setTimeout(observeReveal, 100);
});
