(function () {
    'use strict';

    // "Join Us" now opens a small chooser that sends people to the Rihai Foundation app
    // (advocate / volunteer / family registration). The old form is no longer used.
    var OPTIONS = [
        { href: '/app/#reg-advocate', icon: '⚖️', en: 'Join as an Advocate', hi: 'अधिवक्ता के रूप में जुड़ें', sub: 'Bar Council ID verification · बार काउंसिल ID सत्यापन' },
        { href: '/app/#reg-volunteer', icon: '🤝', en: 'Become a Seva Sathi (field volunteer)', hi: 'सेवा साथी (फ़ील्ड वॉलंटियर) बनें', sub: 'Social workers and anyone who wants to help · जो भी मदद करना चाहे' },
        { href: '/app/#reg-trainee', icon: '🎓', en: 'Law Interns (law students only)', hi: 'लॉ इंटर्न (सिर्फ़ लॉ स्टूडेंट)', sub: 'Currently enrolled law students · अभी पढ़ रहे लॉ स्टूडेंट' },
        { href: '/app/#reg-family', icon: '📝', en: 'Register a legal matter', hi: 'अपना मामला दर्ज करें', sub: 'For families — bail, FIR, court cases · परिवारों के लिए' }
    ];

    function createModal() {
        if (document.getElementById('joinUsModalOverlay')) return;
        var items = OPTIONS.map(function (o) {
            return '<a class="rf-join-opt" href="' + o.href + '">' +
                '<span class="rf-join-ic">' + o.icon + '</span>' +
                '<span class="rf-join-tx"><b>' + o.en + '</b><span>' + o.hi + '</span><small>' + o.sub + '</small></span>' +
                '<span class="rf-join-go">›</span></a>';
        }).join('');
        var html =
            '<div id="joinUsModalOverlay" class="join-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="joinModalTitle" style="display:none;">' +
            '  <div class="join-modal-box">' +
            '    <button type="button" class="join-modal-close" id="joinModalClose" aria-label="Close">&times;</button>' +
            '    <div class="section-title"><h2 id="joinModalTitle">Join Us <span style="display:block;font-size:.6em;opacity:.8">हमसे जुड़ें</span></h2></div>' +
            '    <p style="margin:0 0 14px">Register on the Rihai Foundation app. · रिहाई फाउंडेशन ऐप पर रजिस्टर करें।</p>' +
            items +
            '  </div>' +
            '</div>' +
            '<style>' +
            '.rf-join-opt{display:flex;align-items:center;gap:14px;padding:14px 16px;margin:10px 0;border:1.5px solid #eadfd6;border-radius:16px;background:#fcfaf8;color:#2b2b2b;text-decoration:none;transition:.15s}' +
            '.rf-join-opt:hover{border-color:#9F4D3B;background:#fff4ec;color:#2b2b2b}' +
            '.rf-join-ic{font-size:26px;width:46px;height:46px;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:12px;flex:none}' +
            '.rf-join-tx{flex:1;display:flex;flex-direction:column;line-height:1.3}.rf-join-tx b{font-size:17px}.rf-join-tx span{font-size:14px}.rf-join-tx small{font-size:12px;opacity:.7}' +
            '.rf-join-go{font-size:26px;color:#9F4D3B}' +
            '</style>';
        var wrap = document.createElement('div');
        wrap.innerHTML = html;
        while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

        var overlay = document.getElementById('joinUsModalOverlay');
        document.getElementById('joinModalClose').addEventListener('click', closeModal);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.style.display === 'flex') closeModal(); });
    }

    function openModal() {
        createModal();
        var overlay = document.getElementById('joinUsModalOverlay');
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        if (window.jQuery && window.jQuery('.slicknav_nav').is(':visible')) window.jQuery('.slicknav_btn').trigger('click');
        setTimeout(function () { overlay.classList.add('active'); }, 10);
    }

    function closeModal() {
        var overlay = document.getElementById('joinUsModalOverlay');
        if (!overlay) return;
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(function () { overlay.style.display = 'none'; }, 200);
    }

    document.addEventListener('click', function (e) {
        var trigger = e.target.closest('a[href="#joinUsModal"], .floating-join-us-btn');
        if (trigger) { e.preventDefault(); openModal(); }
    });

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', createModal);
    else createModal();
})();
