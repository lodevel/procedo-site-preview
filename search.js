'use strict';
const one = selector => document.querySelector(selector);
const tour = one('#tour');
if (tour && tour.showModal) {
  const film = tour.querySelector('video');
  one('[data-video]').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    tour.showModal();
    film.play().catch(() => {});
  });
  tour.addEventListener('close', () => film.pause());
  tour.addEventListener('click', event => {
    if (event.target === tour) {
      const r = tour.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) tour.close();
    }
  });
}
const slider = one('#reading');
if (slider) {
  const change = () => {
    const n = slider.valueAsNumber, pass = n >= 27.5 && n <= 28.5;
    one('#volts').textContent = n.toFixed(2) + ' V';
    one('#verdict').textContent = pass ? 'PASS' : 'FAIL';
    one('#verdict').classList.toggle('fail', !pass);
    slider.setAttribute('aria-valuetext', n.toFixed(2) + ' volts');
  };
  slider.addEventListener('input', change);
  one('#reset').onclick = () => { slider.value = '28.02'; change(); };
  change();
}
if (one('.reference') && matchMedia('(max-width: 900px)').matches) one('aside details').open = false;
if (one('#q')) {
  const query = one('#q'), count = one('#count'), matches = one('#matches');
  const buttons = [...document.querySelectorAll('[data-category]')];
  const items = [...document.querySelectorAll('[data-group]')];
  const catalog = one('#catalog');
  const docs = window.helpIndex;
  const params = new URLSearchParams(location.search);
  let group = buttons.find(b => b.dataset.category === params.get('group'))?.dataset.category || 'All';
  query.value = params.get('q') || '';
  function filter() {
    const q = query.value.toLowerCase().trim();
    const words = q.split(/\s+/);
    const includes = value => words.every(word => value.toLowerCase().includes(word));
    let total = 0;
    if (docs) {
      catalog.hidden = !!q;
      matches.hidden = !q;
      matches.replaceChildren();
      if (q) {
        const results = docs.filter(([topic,,title,body]) => includes(topic+' '+title+' '+body));
        const score = ([topic,,title]) => Number(includes(topic))+Number(includes(title))*2;
        results.sort((a,b) => score(b)-score(a));
        for (const [topic,link,title,body] of results) {
          const a = document.createElement('a'), label = document.createElement('strong'), preview = document.createElement('span');
          a.href = link;
          label.textContent = topic + ' · ' + title;
          const pos = Math.max(0,body.toLowerCase().indexOf(words[0])-45);
          preview.textContent = (pos ? '…' : '')+body.slice(pos,pos+190)+(body.length>pos+190?'…':'');
          a.append(label,preview);
          matches.append(a);
        }
        total = results.length;
      }
    } else {
      for (const b of buttons) b.setAttribute('aria-pressed',String(group===b.dataset.category));
      for (const a of items) {
        a.hidden = !(group === 'All' || a.dataset.group===group) || !includes(a.textContent+' '+a.dataset.details);
        if (!a.hidden) total++;
      }
    }
    count.hidden = !q && group === 'All';
    count.textContent = total ? total + (total===1?' result':' results') : 'No matches. Try another term or clear your filters.';
    if (location.protocol !== 'file:') {
      const next = new URL(location.href);
      for (const [key,value] of [['q',query.value],['group',group==='All'?'':group]]) {
        if (value) next.searchParams.set(key,value); else next.searchParams.delete(key);
      }
      history.replaceState(null,'',next);
    }
  }
  query.oninput = filter;
  for (const button of buttons) button.onclick = () => { group=button.dataset.category; filter(); };
  filter();
}
