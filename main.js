/* ============================================================
   1. ПРЕЛОАДЕР
   ============================================================ */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.preloader').classList.add('is-hidden');
    }, 600);
});

/* ============================================================
   2. ДАННЫЕ ПРОЕКТОВ
   ============================================================ */
const projects = [
    {
        icon: '🏥',
        title: 'CRM для Больницы',
        desc: 'Полноценная CRM для управления пациентами, записями к врачам и электронными картами.',
        tags: ['PHP', 'MySQL', 'Bootstrap'],
        url: '#',
    },
    {
        icon: '🏢',
        title: 'CRM "Благоустройство"',
        desc: 'Административная панель для управления заказами, клиентами и ресурсами.',
        tags: ['PHP', 'MySQL', 'FullCalendar'],
        url: '#',
    },
    {
        icon: '🌳',
        title: 'Лендинг "Благоустройство"',
        desc: 'Продающий лендинг с анимациями и формами захвата.',
        tags: ['HTML5', 'CSS3', 'JS'],
        url: '#',
    },
    {
        icon: '🛒',
        title: 'Сайт "ТехноТорг"',
        desc: 'Интернет-магазин с каталогом товаров и корзиной.',
        tags: ['PHP', 'MySQL', 'jQuery'],
        url: '#',
    },
    {
        icon: '🚗✨',
        title: 'Luxury Rent ⭐',
        desc: 'Флагманский проект — платформа для продажи и аренды премиальных автомобилей. Полный бэкенд, личный кабинет, админ-панель.',
        tags: ['Full-stack', 'PHP/MySQL', 'REST API', 'JWT Auth'],
        url: '#',
        featured: true,
    },
];

/* Рендер карточек */
const grid = document.getElementById('projects-grid');
projects.forEach(p => {
    const card = document.createElement('article');
    card.className = 'project-card' + (p.featured ? ' project-card--featured' : '');
    card.innerHTML = `
        <span class="project-card__icon">${p.icon}</span>
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.desc}</p>
        <div class="project-card__tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <span class="project-card__link">Открыть сайт →</span>
    `;
    card.addEventListener('click', () => {
        if (p.url && p.url !== '#') window.open(p.url, '_blank', 'noopener');
    });
    grid.appendChild(card);
});

/* Подсветка курсора на карточках */
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
});

/* ============================================================
   3. VANILLA-TILT
   ============================================================ */
if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll('.project-card'), {
        max: 12,
        speed: 400,
        glare: true,
        'max-glare': 0.15,
        scale: 1.02,
    });
}

/* ============================================================
   4. AOS
   ============================================================ */
if (window.AOS) {
    AOS.init({
        duration: 800,
        once: true,
        offset: 80,
        easing: 'ease-out-cubic',
    });
}

/* ============================================================
   5. THREE.JS — ФОН С ЧАСТИЦАМИ
   ============================================================ */
(function initThree() {
    if (!window.THREE) return;

    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Частицы
    const COUNT = 220;
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 80;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: 0x00e5ff,
        size: 0.35,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Линии между близкими частицами
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.08,
    });
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(COUNT * COUNT * 6);
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // Мышь для параллакса
    const mouse = { x: 0, y: 0 };
    window.addEventListener('mousemove', e => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    const MAX_DIST = 12;

    function animate() {
        requestAnimationFrame(animate);

        points.rotation.y += 0.0006;
        points.rotation.x += 0.0002;

        // Обновляем линии
        const pos = geometry.attributes.position.array;
        const linePos = lineGeometry.attributes.position.array;
        let idx = 0;
        for (let i = 0; i < COUNT; i++) {
            for (let j = i + 1; j < COUNT; j++) {
                const dx = pos[i * 3] - pos[j * 3];
                const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
                const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
                if (dist < MAX_DIST) {
                    linePos[idx++] = pos[i * 3];
                    linePos[idx++] = pos[i * 3 + 1];
                    linePos[idx++] = pos[i * 3 + 2];
                    linePos[idx++] = pos[j * 3];
                    linePos[idx++] = pos[j * 3 + 1];
                    linePos[idx++] = pos[j * 3 + 2];
                }
            }
        }
        lineGeometry.setDrawRange(0, idx / 3);
        lineGeometry.attributes.position.needsUpdate = true;

        // Параллакс
        camera.position.x += (mouse.x * 3 - camera.position.x) * 0.02;
        camera.position.y += (-mouse.y * 3 - camera.position.y) * 0.02;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
})();

/* ============================================================
   6. AICHI BOOST — ДЕМО-ЗАПУСК
   ============================================================ */
(function initAichi() {
    const btn = document.getElementById('aichi-btn');
    const bar = document.getElementById('aichi-bar');
    const status = document.getElementById('aichi-status');
    if (!btn) return;

    const steps = [
        'Отключение телеметрии...',
        'Очистка временных файлов...',
        'Настройка схемы питания...',
        'Отключение служб...',
        'Блокировка доступа к данным...',
        'Создание точки восстановления...',
        '✅ Оптимизация завершена!',
    ];

    let running = false;

    btn.addEventListener('click', () => {
        if (running) return;
        running = true;
        btn.disabled = true;
        btn.textContent = '⚙️ Работаю...';
        let progress = 0;
        let stepIdx = 0;

        const interval = setInterval(() => {
            progress += Math.random() * 8 + 2;
            if (progress > 100) progress = 100;
            bar.style.width = progress + '%';

            const targetStep = Math.min(Math.floor(progress / (100 / steps.length)), steps.length - 1);
            if (targetStep !== stepIdx || progress === 100) {
                stepIdx = targetStep;
                status.textContent = steps[stepIdx];
            }

            if (progress >= 100) {
                clearInterval(interval);
                btn.textContent = '🔁 Повторить';
                btn.disabled = false;
                running = false;
            }
        }, 300);
    });
})();

/* ============================================================
   7. СЧЁТЧИКИ СТАТИСТИКИ
   ============================================================ */
(function initCounters() {
    const counters = document.querySelectorAll('.stat__num[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = +el.dataset.count;
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const interval = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(interval);
                }
                el.textContent = current + '+';
            }, 40);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
})();

/* ============================================================
   8. GSAP — ПЛАВНОЕ ПОЯВЛЕНИЕ HERO
   ============================================================ */
if (window.gsap) {
    gsap.from('.hero__subtitle', { opacity: 0, y: 20, duration: 1, delay: 0.8 });
    gsap.from('.hero__title', { opacity: 0, y: 30, duration: 1, delay: 1 });
    gsap.from('.hero__desc', { opacity: 0, y: 20, duration: 1, delay: 1.2 });
    gsap.from('.btn--primary', { opacity: 0, y: 20, duration: 1, delay: 1.4 });
}