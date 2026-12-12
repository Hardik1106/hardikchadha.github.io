/* Site behaviour: theme toggle, mobile menu, active nav link, scroll progress,
   scroll reveal, card spotlight, hero glow + photo tilt, coursework tabs and
   the animated litmus test, the live inner solar system around the photo, the starfield and
   a hello in the developer console. */
(function () {
    var root = document.documentElement;
    var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- Theme ---------- */
    var themeBtn = document.querySelector('[data-theme-toggle]');
    function label(t) { return t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'; }
    if (themeBtn) {
        themeBtn.setAttribute('aria-label', label(root.dataset.theme));
        themeBtn.addEventListener('click', function () {
            var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
            root.dataset.theme = t;
            try { localStorage.setItem('theme', t); localStorage.removeItem('darkMode'); } catch (e) {}
            themeBtn.setAttribute('aria-label', label(t));
            document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
                m.setAttribute('content', t === 'dark' ? '#100e17' : '#faf9fc');
            });
        });
    }

    /* ---------- Mobile menu ---------- */
    var menuBtn = document.querySelector('[data-menu-toggle]');
    var nav = document.getElementById('site-nav');
    function setMenu(open) {
        root.classList.toggle('menu-open', open);
        if (menuBtn) {
            menuBtn.setAttribute('aria-expanded', String(open));
            menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }
    }
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
        nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
        window.addEventListener('resize', function () { if (window.innerWidth > 960) setMenu(false); });
    }

    /* ---------- Header state + scroll progress ---------- */
    var progress = document.querySelector('.progress');
    var ticking = false;
    function onScroll() {
        ticking = false;
        root.classList.toggle('scrolled', window.scrollY > 8);
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress) {
            progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
        }
        // The footer (Contact) can't reach the middle of the screen, so mark it
        // active in the menu once the page is scrolled to the bottom
        if (max > 0 && window.scrollY >= max - 4) {
            var contact = document.querySelector('#site-nav a[href="#contact"]');
            if (contact) {
                document.querySelectorAll('#site-nav a[aria-current]').forEach(function (a) { a.removeAttribute('aria-current'); });
                contact.setAttribute('aria-current', 'true');
            }
        }
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    /* ---------- Coursework tabs ---------- */
    function selectTab(tab) {
        var group = tab.closest('[data-tabs]');
        group.querySelectorAll('[role="tab"]').forEach(function (t) {
            var on = t === tab;
            t.setAttribute('aria-selected', String(on));
            t.tabIndex = on ? 0 : -1;
            var panel = document.getElementById(t.getAttribute('aria-controls'));
            if (panel) panel.hidden = !on;
        });
    }
    document.addEventListener('click', function (e) {
        var tab = e.target.closest && e.target.closest('[role="tab"]');
        if (tab) selectTab(tab);
    });
    document.addEventListener('keydown', function (e) {
        var tab = e.target.closest && e.target.closest('[role="tab"]');
        if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
        var tabs = Array.prototype.slice.call(tab.parentElement.querySelectorAll('[role="tab"]'));
        var next = tabs[(tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        selectTab(next);
        next.focus();
        e.preventDefault();
    });

    /* ---------- Litmus test animation ---------- */
    function Litmus(el) {
        var steps = el.querySelectorAll('[data-step]');
        var untils = el.querySelectorAll('[data-until]');
        var n = 0, timer = null;
        function show(k) {
            steps.forEach(function (s) {
                var st = +s.dataset.step;
                s.classList.toggle('on', st <= k);
                s.classList.toggle('now', st === k);
            });
            untils.forEach(function (s) { s.classList.toggle('gone', k >= +s.dataset.until); });
        }
        // 0 = reset, 1..6 = steps, then hold on the result for a few beats
        function tick() {
            n = n >= 9 ? 0 : n + 1;
            show(Math.min(n, 6));
            timer = setTimeout(tick, n === 0 ? 700 : 1150);
        }
        this.start = function () { if (!timer) tick(); };
        this.stop = function () { clearTimeout(timer); timer = null; };
        this.final = function () { show(6); };
    }
    var litmusEls = document.querySelectorAll('[data-litmus]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        litmusEls.forEach(function (el) { new Litmus(el).final(); });
    } else {
        var litmusObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                var l = en.target._litmus || (en.target._litmus = new Litmus(en.target));
                if (en.isIntersecting) l.start(); else l.stop();
            });
        }, { threshold: 0.35 });
        litmusEls.forEach(function (el) { litmusObserver.observe(el); });
    }

    /* ---------- The inner solar system around the photo ----------
       The photo is the Sun. Each planet is drawn at its real heliocentric
       ecliptic longitude for the current date, computed from NASA JPL's
       approximate Keplerian elements (Standish, valid 1800-2050) by solving
       Kepler's equation. Orbit sizes are compressed to fit; angles are true.
       Hover (or tap) eases into a time-lapse with a date; leaving rewinds to today. */
    var fig = document.querySelector('[data-orrery]');
    if (fig) {
        // a: orbit radius as a fraction of the box (not to scale)
        // e, L, w: eccentricity, mean longitude, longitude of perihelion at J2000, with rates per century
        var PLANETS = [
            { el: '.p-mercury', a: .375, e: [0.20563593,  0.00001906], L: [252.25032350, 149472.67411175], w: [ 77.45779628, 0.16047689] },
            { el: '.p-venus',   a: .415, e: [0.00677672, -0.00004107], L: [181.97909950,  58517.81538729], w: [131.60246718, 0.00268329] },
            { el: '.p-earth',   a: .455, e: [0.01671123, -0.00004392], L: [100.46457166,  35999.37244981], w: [102.93768193, 0.32327364] },
            { el: '.p-mars',    a: .495, e: [0.09339410,  0.00007882], L: [ -4.55343205,  19140.30268499], w: [-23.94362959, 0.44441088] }
        ];
        var rad = Math.PI / 180, DAY = 86400000;
        PLANETS.forEach(function (p) { p.node = fig.querySelector(p.el); });
        fig.querySelector('.orbits').innerHTML = PLANETS.map(function (p) {
            return '<circle cx="50" cy="50" r="' + (p.a * 100).toFixed(2) + '"' + (p.el === '.p-earth' ? ' class="earth-orbit"' : '') + '/>';
        }).join('');
        var caption = fig.querySelector('.orrery-caption');

        function longitude(p, ms) {
            var T = (ms / DAY + 2440587.5 - 2451545.0) / 36525;          // Julian centuries since J2000
            var e = p.e[0] + p.e[1] * T;
            var L = p.L[0] + p.L[1] * T, w = p.w[0] + p.w[1] * T;
            var M = ((L - w) % 360 + 540) % 360 - 180;                    // mean anomaly, -180..180
            var Mr = M * rad, E = Mr + e * Math.sin(Mr);
            for (var k = 0; k < 6; k++) E -= (E - e * Math.sin(E) - Mr) / (1 - e * Math.cos(E));  // Kepler's equation
            var v = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
            return v + w * rad;                                           // heliocentric longitude (radians)
        }
        function draw(ms) {
            PLANETS.forEach(function (p) {
                var lon = longitude(p, ms);
                var x = Math.cos(lon), y = -Math.sin(lon);                // north up, planets move anticlockwise
                p.node.style.left = (50 + x * p.a * 100) + '%';
                p.node.style.top = (50 + y * p.a * 100) + '%';
                p.node.classList.toggle('label-left', x < 0);   // keep a label on the outer side
            });
            caption.textContent = new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
                (Math.abs(ms - Date.now()) < DAY ? ' · today' : '');
        }

        var now = Date.now(), shown = now, speed = 0, target = 0, frame = null, last = null;
        var LAPSE = 24 * DAY;        // time-lapse: 24 days per second
        function tick(t) {
            if (last !== null) {
                var dt = Math.min((t - last) / 1000, .1);
                speed += (target - speed) * Math.min(1, dt * 3.5);     // ease towards the target speed
                shown += speed * dt;
                if (target <= 0 && shown <= Date.now()) {               // back at today: stop
                    shown = Date.now(); speed = target = 0;
                    fig.classList.remove('live');
                }
            }
            last = t;
            draw(shown);
            frame = (speed !== 0 || target !== 0) ? requestAnimationFrame(tick) : null;
            if (!frame) last = null;
        }
        function run(s) { target = s; if (!frame) frame = requestAnimationFrame(tick); }
        function play() { fig.classList.add('live'); if (!reduceMotion) run(LAPSE); else draw(shown); }
        function stop() {
            if (reduceMotion || shown <= Date.now()) { fig.classList.remove('live'); shown = Date.now(); speed = target = 0; draw(shown); return; }
            run(-Math.max((shown - Date.now()) * 1.6, LAPSE));        // rewind to today in well under a second
        }
        draw(now);
        var lastPointer = 'mouse';
        fig.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; });
        fig.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') play(); });
        fig.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') stop(); });
        fig.addEventListener('click', function () {                       // tap on phones
            if (lastPointer === 'mouse') return;
            if (target > 0) stop(); else play();
        });
        // keep "today" correct if the page stays open past midnight
        setInterval(function () { if (!target && !speed && !fig.classList.contains('live')) { shown = Date.now(); draw(shown); } }, 60000);
    }

    /* ---------- Starfield + an occasional shooting star ---------- */
    var sky = document.querySelector('.sky');
    if (sky) {
        var count = window.innerWidth < 720 ? 40 : 80;
        var stars = '';
        for (var i = 0; i < count; i++) {
            var big = Math.random() < .12;
            stars += '<span class="star" style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 100).toFixed(2) +
                '%;--s:' + (big ? 3 : (Math.random() < .5 ? 1.5 : 2)) + 'px;--o:' + (big ? .7 : .25 + Math.random() * .4).toFixed(2) +
                ';--d:' + (2.5 + Math.random() * 4).toFixed(1) + 's;--delay:-' + (Math.random() * 6).toFixed(1) + 's"></span>';
        }
        sky.innerHTML = stars;
        if (!reduceMotion) {
            (function shoot() {
                setTimeout(function () {
                    if (!document.hidden && window.scrollY < 700) {
                        var s = document.createElement('span');
                        s.className = 'shooting-star';
                        s.style.left = (35 + Math.random() * 60) + '%';
                        s.style.top = (8 + Math.random() * 30) + '%';
                        s.style.setProperty('--angle', (145 + Math.random() * 25) + 'deg');
                        s.addEventListener('animationend', function () { s.remove(); });
                        sky.appendChild(s);
                    }
                    shoot();
                }, 9000 + Math.random() * 14000);
            })();
        }
    }

    /* ---------- A hello for anyone who opens the developer console ---------- */
    try {
        var email = (window.SITE && SITE.profile && SITE.profile.email) || '';
        console.log(
            '%c        *\n   .        ✦         .\n        /\\\n       /  \\     *\n      | ⊢  |\n      |    |\n     /|    |\\\n    /_|____|_\\\n       ^^^^\n' +
            '%cHi there, fellow explorer! 👋\n' +
            '%cThis site is hand-written HTML, CSS and JavaScript: no framework, no build step.\n' +
            'All the content lives in data/*.js, so poke around.\n' +
            (email ? 'Found a bug or want to talk research? ' + email + '\n' : ''),
            'color:#a78bfa;font-family:monospace;font-size:13px;line-height:1.2',
            'color:#8b5cf6;font-size:15px;font-weight:bold;line-height:2',
            'font-size:12px;line-height:1.6'
        );
    } catch (e) {}

    /* ---------- Pointer effects (mouse only) ---------- */
    if (finePointer && !reduceMotion) {
        // Spotlight that follows the cursor inside cards
        document.addEventListener('pointermove', function (e) {
            var card = e.target.closest && e.target.closest('.card');
            if (!card) return;
            var r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        }, { passive: true });

        // Glow that follows the cursor across the hero, and a gentle photo tilt
        var hero = document.querySelector('.hero');
        var main = document.getElementById('main');
        var portrait = document.querySelector('.portrait');
        if (hero && main) {
            hero.addEventListener('pointermove', function (e) {
                var m = main.getBoundingClientRect();
                main.style.setProperty('--hx', (e.clientX - m.left) + 'px');
                main.style.setProperty('--hy', (e.clientY - m.top) + 'px');
                main.classList.add('glow-on');
                if (portrait) {
                    var p = portrait.getBoundingClientRect();
                    var dx = (e.clientX - (p.left + p.width / 2)) / window.innerWidth;
                    var dy = (e.clientY - (p.top + p.height / 2)) / window.innerHeight;
                    portrait.style.transform = 'perspective(900px) rotateY(' + (dx * 14).toFixed(2) + 'deg) rotateX(' + (-dy * 14).toFixed(2) + 'deg)';
                }
            }, { passive: true });
            hero.addEventListener('pointerleave', function () {
                main.classList.remove('glow-on');
                if (portrait) portrait.style.transform = '';
            });
        }
    }

    /* ---------- Active nav link + reveal on scroll ---------- */
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
        return;
    }

    var links = Array.prototype.slice.call(document.querySelectorAll('#site-nav a[href^="#"]'));
    if (links.length) {
        var byId = {};
        links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
        var navObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (a) { a.removeAttribute('aria-current'); });
                var link = byId[entry.target.id];
                if (link) link.setAttribute('aria-current', 'true');
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        document.querySelectorAll('main section[id], footer[id]').forEach(function (s) { navObserver.observe(s); });
    }

    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > .reveal') : [];
            var index = Math.max(Array.prototype.indexOf.call(siblings, el), 0);
            var delay = Math.min(index, 6) * 80;
            el.style.transitionDelay = delay + 'ms';
            el.classList.add('in');
            // Clear the delay afterwards so hover effects stay instant
            setTimeout(function () { el.style.transitionDelay = ''; }, delay + 800);
            revealObserver.unobserve(el);
        });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });
})();
