/* The globe introduces the place. Each view answers a question about it. */
function setupStory() {
 const chapters = {
  match: {
   title: 'How much can an annual average hide?',
   intro: 'Two projections can have nearly identical annual averages. Open up the year to compare the same month at both places.',
   next: ['explore', 'Follow the warming over time']
  },
  explore: {
   title: 'When do the pathways pull apart?',
   intro: 'Compare annual values with the 20-year average. Use the selected years to compare warming across all four cities below.',
   next: ['seasonal', 'Look inside the selected years']
  },
  seasonal: {
   title: 'Does every month warm by the same amount?',
   intro: 'Compare each month with its historical average. Change the selected years to see how the seasonal pattern develops.',
   next: ['takeaway', 'See what the average leaves out']
  }
 };
 const globeSection = document.getElementById('top');
 const evidence = document.getElementById('evidence');
 const title = document.getElementById('evidence-title');
 const storyNext = document.getElementById('story-next');
 const storyLocation = document.getElementById('story-location');
 const links = [...document.querySelectorAll('.story-views [data-story-target]')];
 const aboveStory = new Set(['methods', 'progress', 'takeaway']);
 let active = 'match';

 function updateLocation() {
  storyLocation.textContent = active === 'match'
   ? '2081–2100 · London and New York'
   : `${state.location} · ${period()}`;
 }

 function showChapter(id, moveFocus = false) {
  const chapter = id === 'compare' ? 'explore' : id;
  if (Object.hasOwn(chapters, chapter)) active = chapter;
  else if (id === 'top' || id === '') active = 'top';
  else if (!aboveStory.has(id) || active === 'top') active = 'match';
  const isGlobe = active === 'top';
  globeSection.hidden = !isGlobe;
  evidence.hidden = isGlobe;
  if (!isGlobe) {
   const step = chapters[active];
   for (const name of Object.keys(chapters)) {
    document.getElementById(name).hidden = name !== active;
   }
   document.getElementById('shared-controls').hidden = active === 'match';
   title.textContent = step.title;
   document.getElementById('evidence-intro').textContent = step.intro;
   const [next, label] = step.next;
   storyNext.href = `#${next}`;
   storyNext.dataset.storyTarget = next;
   storyNext.textContent = label;
   for (const link of links) {
    if (link.dataset.storyTarget === active) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
   }
   updateLocation();
  }
  if (id === 'compare' || aboveStory.has(id)) {
   document.getElementById(id).scrollIntoView({block: 'start'});
   if (moveFocus) document.getElementById(id).querySelector('h2, h3, summary')?.focus({preventScroll: true});
  } else {
   window.scrollTo({top: 0, behavior: 'instant'});
   if (moveFocus) (isGlobe ? document.getElementById('flight-title') : title).focus({preventScroll: true});
  }
 }

 document.getElementById('flight-title').tabIndex = -1;
 document.getElementById('takeaway-title').tabIndex = -1;
 document.addEventListener('click', event => {
  const link = event.target.closest('[data-story-target]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const target = link.dataset.storyTarget;
  if (location.hash !== `#${target}`) history.pushState(null, '', `#${target}`);
  showChapter(target, true);
 });
 window.addEventListener('hashchange', () => showChapter(location.hash.slice(1)));
 document.addEventListener('climate-selection', updateLocation);
 showChapter(location.hash.slice(1));
}
