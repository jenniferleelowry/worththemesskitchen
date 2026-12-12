
(function(){
  function init(root) {
    let recipes = [];
    let tagLabels = {};
    try {
      recipes = JSON.parse(root.dataset.recipes || '[]');
      tagLabels = JSON.parse(root.dataset.tagLabels || '{}');
    } catch (e) { return; }
    if (!recipes.length) return;

    let filtered = recipes.slice();
    let index = 0;

    const card = root.querySelector('.wtm-card');
    const img = root.querySelector('.wtm-card__image');
    const imgLink = root.querySelector('.wtm-card__image-link');
    const titleLink = root.querySelector('.wtm-card__title-link');
    const title = root.querySelector('.wtm-card__title');
    const stars = root.querySelector('.wtm-stars');
    const effort = root.querySelector('.wtm-effort');
    const time = root.querySelector('.wtm-time');
    const score = root.querySelector('.wtm-score');
    const tags = root.querySelector('.wtm-tags');
    const make = root.querySelector('.wtm-btn--make');
    const dots = root.querySelector('.wtm-dots');

    function drawDots() {
      dots.innerHTML = '';
      const count = Math.min(filtered.length, 5);
      for (let i=0;i<count;i++) {
        const d = document.createElement('span');
        d.className = 'wtm-dot' + (i === (index % count) ? ' is-active' : '');
        dots.appendChild(d);
      }
    }

    function render() {
      if (!filtered.length) return;
      if (index >= filtered.length) index = 0;
      if (index < 0) index = filtered.length - 1;
      const r = filtered[index];

      img.src = r.image || '';
      img.alt = r.title || '';
      title.textContent = r.title || '';
      imgLink.href = r.url || '#';
      titleLink.href = r.url || '#';
      make.href = r.url || '#';

      stars.textContent = '★'.repeat(r.yum) + '☆'.repeat(5-r.yum);
      stars.setAttribute('aria-label', r.yum + ' out of 5 yumminess');
      effort.textContent = '♜'.repeat(r.effort) + '♙'.repeat(5-r.effort);
      effort.setAttribute('aria-label', r.effort + ' out of 5 effort');
      time.textContent = r.time ? '◷ ' + r.time : 'See recipe';
      score.textContent = r.score + '/10';

      tags.innerHTML = '';
      (r.tags || []).slice(0,4).forEach(function(t) {
        const s = document.createElement('span');
        s.className = 'wtm-tag';
        s.textContent = tagLabels[t] || t;
        tags.appendChild(s);
      });

      drawDots();
    }

    function move(dir) {
      card.classList.add(dir > 0 ? 'is-exiting-left' : 'is-exiting-right');
      window.setTimeout(function(){
        index += dir;
        if (index >= filtered.length) index = 0;
        if (index < 0) index = filtered.length - 1;
        render();
        card.classList.remove('is-exiting-left','is-exiting-right');
      }, 220);
    }

    root.querySelector('.wtm-arrow--next').addEventListener('click', function(){ move(1); });
    root.querySelector('.wtm-arrow--prev').addEventListener('click', function(){ move(-1); });
    root.querySelector('.wtm-btn--skip').addEventListener('click', function(){ move(1); });

    root.querySelectorAll('.wtm-filter').forEach(function(btn){
      btn.addEventListener('click', function(){
        root.querySelectorAll('.wtm-filter').forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-pressed','false'); });
        btn.classList.add('is-active');btn.setAttribute('aria-pressed','true');
        const f = btn.dataset.filter;
        filtered = f === 'all' ? recipes.slice() : recipes.filter(r => (r.tags || []).includes(f));
        index = 0;
        const empty = !filtered.length;
        root.querySelector('.wtm-card').hidden = empty;
        root.querySelector('.wtm-actions').hidden = empty;
        root.querySelectorAll('.wtm-arrow').forEach(b => b.disabled = empty || filtered.length < 2);
        root.querySelector('.discovery-status').textContent = empty ? 'No recipes in this collection yet. Try another filter.' : filtered.length + ' recipes to explore';
        if (empty) dots.innerHTML = '';
        render();
      });
    });

    card.tabIndex=0; card.setAttribute('aria-label','Recipe card. Use left and right arrow keys to browse.');
    card.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}});
    let startX = null;
    card.addEventListener('touchstart', function(e){
      startX = e.changedTouches[0].clientX;
    }, {passive:true});
    card.addEventListener('touchend', function(e){
      if (startX === null) return;
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 55) move(diff < 0 ? 1 : -1);
      startX = null;
    }, {passive:true});

    render();
  }

  function start(){
    document.querySelectorAll('.wtm-discovery').forEach(init);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
