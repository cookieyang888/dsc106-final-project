/* The globe introduces the place. Each view answers a question about it. */
function setupStory() {
 const links = [...document.querySelectorAll('.flight-actions [data-story-target]')];
 const chapters = new Map(links.map(link => [link.dataset.storyTarget, link.textContent.trim()]));
 const evidence = document.getElementById('evidence');
 const closeButton = document.getElementById('evidence-close');
 const scrollRegion = document.getElementById('evidence-scroll');
 const globeSections = new Set(['methods', 'takeaway']);

 function showChapter(id) {
  hideTip();
  if (id === 'top' || id === '' || globeSections.has(id)) {
   if (evidence.open) evidence.close();
   if (globeSections.has(id)) document.getElementById(id).scrollIntoView({behavior: 'instant'});
   return;
  }

  const active = chapters.has(id) ? id : 'explore';

  for (const name of chapters.keys()) {
   document.getElementById(name).hidden = name !== active;
  }
  document.getElementById('shared-controls').hidden = active === 'match';
  evidence.setAttribute('aria-label', chapters.get(active));
  if (!evidence.open) {
   evidence.showModal();
   window.scrollTo({top: 0, behavior: 'instant'});
  }

  scrollRegion.scrollTop = 0;
  if (id === 'compare') {
   const target = document.getElementById('compare');
   scrollRegion.scrollTop = target.getBoundingClientRect().top - scrollRegion.getBoundingClientRect().top;
  }
 }

 closeButton.addEventListener('click', () => evidence.close());
 evidence.addEventListener('click', event => {
  if (event.target === evidence) evidence.close();
 });
 evidence.addEventListener('close', () => {
  hideTip();
  if (evidence.open || globeSections.has(location.hash.slice(1))) return;
  window.scrollTo({top: 0, behavior: 'instant'});
  if (location.hash && location.hash !== '#top') history.replaceState(null, '', '#top');
 });

 links.forEach(link => {
  link.addEventListener('click', event => {
   if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   event.preventDefault();
   const target = link.dataset.storyTarget;
   document.dispatchEvent(new Event('globe-chapter'));
   if (location.hash !== `#${target}`) history.pushState(null, '', `#${target}`);
   showChapter(target);
  });
 });
 window.addEventListener('hashchange', () => showChapter(location.hash.slice(1)));
 showChapter(location.hash.slice(1));
}
