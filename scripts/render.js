/* Builds the page from the files in /data. You shouldn't need to edit this
   to change content: edit the data files instead. */
(function () {
    var S = window.SITE || {};
    var P = S.profile || {};

    /* ---------- helpers ---------- */
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }
    function newTab(url) {
        return /^https?:/i.test(url) || /\.pdf$/i.test(url) ? ' target="_blank" rel="noopener"' : '';
    }
    // Inline formatting: **bold**, *italic*, [text](url)
    function fmt(s) {
        return esc(s)
            .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, text, url) {
                return '<a href="' + url + '"' + newTab(url) + '>' + text + '</a>';
            })
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    }
    function fill(id, html) {
        var el = document.getElementById(id);
        if (el) el.innerHTML = html;
    }
    function list(items, fn) { return (items || []).filter(Boolean).map(fn).join(''); }
    function hasUrl(l) { return l && l.url; }
    function tags(t) {
        return t && t.length ? '<ul class="tags">' + list(t, function (x) { return '<li>' + esc(x) + '</li>'; }) + '</ul>' : '';
    }
    // Hide a whole section (and its nav link) when its data is empty
    function hideIfEmpty(sectionId, items) {
        if (items && items.length) return;
        var sec = document.getElementById(sectionId);
        if (sec) sec.hidden = true;
        var link = document.querySelector('#site-nav a[href="#' + sectionId + '"]');
        if (link) link.hidden = true;
    }

    var ARROW = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    var MAIL = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
    var ICONS = {
        github: '<svg class="i i-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
        linkedin: '<svg class="i i-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>'
    };
    var CAP = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5M22 9.5V15"/></svg>';

    /* Store-buffering (SB) litmus test as a still figure. The "Step through"
       button (main.js) walks through why both reads can return 0. */
    var LITMUS =
        '<figure class="sb" data-sb data-step="0">' +
        '<figcaption class="sb-head"><span>Store buffering</span><small>a classic weak-memory test</small></figcaption>' +
        '<p class="sb-init">Initially <code>x = y = 0</code></p>' +
        '<div class="sb-threads">' +
            '<div class="sb-thread"><p>Thread 0</p><code class="s1">x = 1</code><code class="s3">r0 = y<b>0</b></code><div class="sb-buf">buffer <span class="s1">x=1</span></div></div>' +
            '<div class="sb-thread"><p>Thread 1</p><code class="s2">y = 1</code><code class="s4">r1 = x<b>0</b></code><div class="sb-buf">buffer <span class="s2">y=1</span></div></div>' +
        '</div>' +
        '<div class="sb-mem">memory <code>x = <span class="roll"><i>0</i><i>1</i></span></code> <code>y = <span class="roll"><i>0</i><i>1</i></span></code></div>' +
        '<p class="sb-q">Can both reads return 0?</p>' +
        '<div class="sb-ans"><span>Sequential consistency <b class="no">no</b></span><span>x86-TSO <b class="yes">yes</b></span></div>' +
        // all captions share one grid cell, so the figure is always as tall as the longest one
        '<p class="sb-caption" aria-live="polite">' +
            '<span class="c0">Step through to see why both reads can return 0.</span>' +
            '<span class="c1">Thread 0 writes x = 1. The write waits in its store buffer; memory still has x = 0.</span>' +
            '<span class="c2">Thread 1 writes y = 1. It also waits, in Thread 1\u2019s own buffer.</span>' +
            '<span class="c3">Thread 0 reads y. Memory still says 0, so r0 = 0.</span>' +
            '<span class="c4">Thread 1 reads x. Memory still says 0, so r1 = 0.</span>' +
            '<span class="c5">Only now do the buffers drain. Both reads already returned 0: allowed on x86-TSO, impossible under sequential consistency.</span>' +
        '</p>' +
        '<button class="sb-btn" type="button">Step through</button>' +
        '</figure>';

    /* One list entry: used by Research, Experience, Education, Publications.
       o = { title, url, when, meta, desc, points, tags, links, extra, featured, visual, cls } */
    function entry(o) {
        var title = o.url
            ? '<a href="' + esc(o.url) + '"' + newTab(o.url) + '>' + esc(o.title) + ARROW + '</a>'
            : esc(o.title);
        var links = (o.links || []).filter(hasUrl);
        var body =
            '<div class="entry-head"><h3>' + title + '</h3>' +
            (o.when ? '<span class="entry-when">' + esc(o.when) + '</span>' : '') + '</div>' +
            (o.meta ? '<p class="entry-meta">' + o.meta + '</p>' : '') +
            (o.desc ? '<p class="entry-desc">' + fmt(o.desc) + '</p>' : '') +
            (o.points && o.points.length ? '<ul class="entry-points">' + list(o.points, function (p) { return '<li>' + fmt(p) + '</li>'; }) + '</ul>' : '') +
            tags(o.tags) +
            (links.length ? '<div class="entry-links">' + list(links, function (l) {
                return '<a href="' + esc(l.url) + '"' + newTab(l.url) + '>' + esc(l.label) + ARROW + '</a>';
            }) + '</div>' : '') +
            (o.extra || '');
        var visual = o.visual === 'litmus' ? LITMUS : '';
        return '<article class="entry' + (o.featured ? ' featured' : '') + (visual ? ' has-visual' : '') + (o.cls ? ' ' + o.cls : '') + ' reveal">' +
            (visual ? '<div class="entry-main">' + body + '</div><div class="entry-visual">' + visual + '</div>' : body) +
            '</article>';
    }

    var links = (P.links || []).filter(hasUrl);
    var github = links.filter(function (l) { return /github\.com/i.test(l.url); })[0];

    /* ---------- header, hero, footer ---------- */
    var name = P.name || '';
    var parts = name.trim().split(/\s+/);
    var last = parts.length > 1 ? parts.pop() : '';
    fill('brand', esc(name) + '<span>.</span>');
    // Tagline parts split on " · " so phones can show them as separate lines
    fill('hero-tagline', String(P.tagline || '').split(/\s+·\s+/).map(function (t) { return '<span>' + esc(t) + '</span>'; })
        .join('<span class="sep" aria-hidden="true"> · </span>'));
    fill('hero-name',
        '<span class="w"><span style="--i:0">' + esc(parts.join(' ')) + '</span></span>' +
        (last ? '<br><span class="w"><span class="grad-text" style="--i:1">' + esc(last) + '</span></span>' : ''));
    fill('hero-intro', fmt(P.intro));
    fill('footer-name', '© ' + new Date().getFullYear() + ' ' + esc(name));

    var photo = document.getElementById('hero-photo');
    if (photo && P.photo) { photo.src = P.photo; photo.alt = 'Portrait of ' + name; }

    var heroLinks = links.filter(function (l) { return l.showInHero; });
    var iconOf = function (l) { return ICONS[String(l.label).toLowerCase()]; };
    fill('hero-actions',
        (P.resume ? '<a class="btn btn-primary" href="' + esc(P.resume) + '"' + newTab(P.resume) + '>Résumé ' + ARROW + '</a>' : '') +
        (P.email ? '<a class="btn" href="mailto:' + esc(P.email) + '">' + MAIL + ' Email</a>' : '') +
        list(heroLinks.filter(function (l) { return !iconOf(l); }), function (l) {
            return '<a class="btn" href="' + esc(l.url) + '"' + newTab(l.url) + '>' + esc(l.label) + ' ' + ARROW + '</a>';
        }) +
        '<span class="social-inline">' +
        list(heroLinks.filter(iconOf), function (l) {
            return '<a class="icon-btn" href="' + esc(l.url) + '"' + newTab(l.url) + ' aria-label="' + esc(l.label) + '">' + iconOf(l) + '</a>';
        }) +
        '</span>');

    /* ---------- about + skills (tiles) ---------- */
    fill('about-text', list(P.about, function (p) { return '<p>' + fmt(p) + '</p>'; }));
    fill('skills', list(S.skills, function (g) {
        return '<div class="skill-tile card reveal"><h3>' + esc(g.group) + '</h3><ul class="chips">' +
            list(g.items, function (s) { return '<li>' + esc(s) + '</li>'; }) + '</ul></div>';
    }));

    /* ---------- about: quick facts + "Currently" ---------- */
    var I = function (d, fill) {
        return '<svg class="i' + (fill ? ' i-fill' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
    };
    var ABOUT_ICONS = {
        logic:  '<span class="glyph">⊢</span>',
        learn:  I('<path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/>'),
        book:   I('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
        ball:   '<span class="dot-ball"></span>',
        chess:  '<span class="glyph glyph-chess">♞</span>',
        pin:    I('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
        planet: I('<circle cx="12" cy="12" r="5"/><path d="M4.5 15.5C2 17.5 1.5 19 2.2 19.7c1.3 1.3 6.6-1.6 11.8-6.8s8.1-10.5 6.8-11.8c-.7-.7-2.2-.2-4.2 2.3"/>'),
        code:   I('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>'),
        star:   I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
        music:  I('<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'),
        camera: I('<path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>')
    };
    var iconFor = function (name) { return ABOUT_ICONS[name] || ABOUT_ICONS.star; };

    var facts = (S.facts || []).filter(function (f) { return f && f.text; });
    fill('facts', list(facts, function (f) {
        return '<li><span class="fact-icon">' + iconFor(f.icon) + '</span>' + fmt(f.text) + '</li>';
    }));
    if (!facts.length) { var fe = document.getElementById('facts'); if (fe) fe.remove(); }

    var cur = S.currently || {};
    var curItems = (cur.items || []).filter(function (it) { return it && it.text; });
    if (curItems.length) {
        fill('currently',
            '<div class="currently-head"><h3><span class="live-dot" aria-hidden="true"></span>' + esc(cur.title || 'Currently') + '</h3>' +
            (cur.updated ? '<span>' + esc(cur.updated) + '</span>' : '') + '</div>' +
            '<ul>' + list(curItems, function (it) {
                return '<li><span class="cur-icon">' + iconFor(it.icon) + '</span><span class="cur-body"><span class="cur-label">' + esc(it.label) +
                    '</span><span class="cur-text">' + fmt(it.text) + '</span></span></li>';
            }) + '</ul>');
    } else {
        var ce0 = document.getElementById('currently'); if (ce0) ce0.remove();
    }

    /* ---------- news (hidden while empty) ---------- */
    var news = S.news || [];
    if (news.length) {
        document.getElementById('news').hidden = false;
        fill('news-list', list(news, function (n) {
            return '<li class="reveal"><span class="news-date">' + esc(n.date) + '</span><span>' + fmt(n.text) + '</span></li>';
        }));
    }
    hideIfEmpty('news', news);

    /* ---------- research ---------- */
    var research = (S.research || []).slice().sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    fill('research-list',
        (S.researchIntro ? '<p class="section-intro reveal">' + fmt(S.researchIntro) + '</p>' : '') +
        list(research, function (r) {
            return entry({ title: r.title, when: r.when, meta: r.meta ? fmt(r.meta) : '', desc: r.description,
                           tags: r.tags, links: r.links, featured: r.featured, visual: r.visual });
        }));
    hideIfEmpty('research', research);

    /* ---------- publications ---------- */
    var pubs = S.publications || [];
    fill('publication-list', pubs.length
        ? list(pubs, function (p) {
            var venue = [p.venue, p.year].filter(Boolean).map(esc).join(', ');
            var meta = [p.authors ? fmt(p.authors) : '', venue ? '<em>' + venue + '</em>' : ''].filter(Boolean).join('<br>');
            return entry({ title: p.title, url: p.url, meta: meta });
        })
        : '<p class="soon reveal">Coming soon.</p>');

    /* ---------- experience (timeline) ---------- */
    fill('experience-list', (S.experience || []).length
        ? '<div class="timeline reveal">' + list(S.experience, function (x) {
            return entry({ title: x.role, when: x.when, meta: fmt(x.org), points: x.points });
        }) + '</div>'
        : '');
    hideIfEmpty('experience', S.experience);

    /* ---------- projects (cards) ---------- */
    var gh = document.getElementById('github-link');
    if (gh) { if (github) gh.href = github.url; else gh.remove(); }
    fill('project-list', list(S.projects, function (p) {
        var title = p.url
            ? '<a class="stretch" href="' + esc(p.url) + '"' + newTab(p.url) + '>' + esc(p.title) + '</a>'
            : esc(p.title);
        return '<article class="project card reveal">' +
            '<div class="project-top">' + (p.when ? '<span class="entry-when">' + esc(p.when) + '</span>' : '<span></span>') +
            (p.url ? '<span class="project-arrow">' + ARROW + '</span>' : '') + '</div>' +
            '<h3>' + title + '</h3>' +
            (p.description ? '<p>' + fmt(p.description) + '</p>' : '') +
            tags(p.tags) + '</article>';
    }));
    hideIfEmpty('projects', S.projects);

    /* ---------- education (coursework as semester tabs) ---------- */
    var uid = 0;
    fill('edu-list', list(S.education, function (e) {
        var terms = (e.coursework || []).filter(function (t) { return t && t.courses && t.courses.length; });
        var extra = '';
        if (terms.length) {
            var id = 'cw' + (uid++), sel = terms.length - 1;
            extra = '<div class="coursework" data-tabs>' +
                '<p class="course-label">Coursework</p>' +
                '<div class="tabs" role="tablist" aria-label="Coursework by semester">' +
                terms.map(function (t, i) {
                    var label = String(t.term).replace(/^Semester\s*/i, 'Sem ');
                    return '<button class="tab" type="button" role="tab" id="' + id + 't' + i + '" aria-controls="' + id + 'p' + i +
                        '" aria-selected="' + (i === sel) + '" tabindex="' + (i === sel ? 0 : -1) + '">' + esc(label) + '</button>';
                }).join('') + '</div>' +
                terms.map(function (t, i) {
                    return '<div class="tab-panel" role="tabpanel" id="' + id + 'p' + i + '" aria-labelledby="' + id + 't' + i + '"' + (i === sel ? '' : ' hidden') + '>' +
                        '<ul class="chips">' + t.courses.map(function (c, j) { return '<li style="--i:' + j + '">' + esc(c) + '</li>'; }).join('') + '</ul></div>';
                }).join('') + '</div>';
        }
        var score = e.score ? (e.scoreLabel ? esc(e.scoreLabel) + ' ' : '') + esc(e.score) : '';
        return entry({ title: e.school, when: e.when, meta: [esc(e.degree), score].filter(Boolean).join(' · '), extra: extra });
    }));
    hideIfEmpty('education', S.education);

    /* ---------- achievements (cards) ---------- */
    fill('achievement-list', list(S.achievements, function (g) {
        var deco = g.icon === 'pingpong'
            ? '<span class="tt" aria-hidden="true"><span class="tt-x"><span class="tt-ball"></span></span></span>'
            : '<span class="ach-icon" aria-hidden="true">' + CAP + '</span>';
        return '<div class="ach-card card reveal"><div class="ach-head"><h3>' + esc(g.group) + '</h3>' + deco + '</div>' +
            '<ul class="ach-list">' + list(g.items, function (it) {
                return '<li><span>' + fmt(it.text) + '</span>' + (it.year ? '<small>' + esc(it.year) + '</small>' : '') + '</li>';
            }) + '</ul></div>';
    }));
    hideIfEmpty('achievements', S.achievements);

    /* ---------- contact ---------- */
    var ce = document.getElementById('contact-email');
    if (ce) {
        if (P.email) { ce.innerHTML = '<span>' + esc(P.email).replace('@', '@<wbr>') + '</span>' + ARROW; ce.href = 'mailto:' + P.email; }
        else ce.remove();
    }
    fill('contact-links',
        list(links, function (l) { return '<li><a href="' + esc(l.url) + '"' + newTab(l.url) + '>' + esc(l.label) + '</a></li>'; }) +
        (P.resume ? '<li><a href="' + esc(P.resume) + '"' + newTab(P.resume) + '>Résumé</a></li>' : ''));
})();
