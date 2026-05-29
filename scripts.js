// ── NAVBAR SCROLL EFFECT ──────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── SCROLL REVEAL ─────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.week-card, .book-card, .resource-card, .tool-card, .eval-item, .instructor-card, .objectives-list li'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ── RESOURCE TABS ─────────────────────────────────────
document.querySelectorAll('.res-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.res-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.res-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// ── SEARCH DATA (UPDATED TO MATCH ACTUAL SLIDES) ───────────────────────────────────────
const searchData = [
  // WEEKLY TOPICS - Matches your actual course content
  { week:'1', date:'2026-01-12', topic:'usability', title:'Introduction to HCI', desc:'History, scope, and the usability challenge. Overview of HCI as a discipline.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="1"]' },
  { week:'2', date:'2026-01-19', topic:'cognitive', title:'Human Information Processing', desc:'Understanding human information processing and its implications for UI design.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="2"]' },
  { week:'3', date:'2026-01-26', topic:'computer', title:'The Computer in HCI', desc:'Exploring the role of the computer in human-computer interaction.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="3"]' },
  { week:'4', date:'2026-02-02', topic:'interaction', title:'The Interaction Model', desc:'The interaction model and its application to user-centered design.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="4"]' },
  { week:'5', date:'2026-02-09', topic:'ergonomics', title:'Ergonomics & Workspace Design', desc:'Physical ergonomics, workspace layout, and anthropometry in HCI.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="5"]' },
  { week:'6', date:'2026-02-16', topic:'media', title:'Media & Interface Styles', desc:'Explores different interaction paradigms including WIMP, touch, voice, gesture, and multimodal interfaces.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="6"]' },
  { week:'7', date:'2026-02-23', topic:'ucd', title:'Design & TCUID & UCD', desc:'Task-Centered User Interface Design (TCUID) and User-Centered Design (UCD) principles, methods, and their application in creating usable interfaces.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="7"]' },
  { week:'8', date:'2026-03-02', topic:'heuristics', title:'Heuristics & Design Guidelines for User Interface', desc:'Covers Jakob Nielsen\'s 10 usability heuristics, design principles, and best practices for creating intuitive and user-friendly interfaces.', section:'Weekly Topics', targetId:'topics', targetSelector:'.week-card[data-week="8"]' },

  // LECTURE SLIDES - Matches your resources panel
  { week:'1', date:'2026-01-12', topic:'usability', title:'Slides: Introduction to HCI', desc:'Download PPT covering history, scope, and the usability challenge.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="1"][data-topic="usability"]', tab:'slides' },
  { week:'2', date:'2026-01-19', topic:'cognitive', title:'Slides: Human Information Processing', desc:'Download PPT covering HIP and its implications for UI design.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="2"][data-topic="cognitive"]', tab:'slides' },
  { week:'3', date:'2026-01-26', topic:'computer', title:'Slides: The Computer in HCI', desc:'Download PPT exploring the role of the computer in HCI.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="3"][data-topic="research"]', tab:'slides' },
  { week:'4', date:'2026-02-02', topic:'interaction', title:'Slides: The Interaction Model', desc:'Download PPT covering interaction models and user-centered design.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="4"][data-topic="design"]', tab:'slides' },
  { week:'5', date:'2026-02-09', topic:'ergonomics', title:'Slides: Ergonomics & Workspace Design', desc:'Download PPT covering physical ergonomics, workspace layout, and anthropometry.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="5"][data-topic="prototyping"]', tab:'slides' },
  { week:'6', date:'2026-02-16', topic:'media', title:'Slides: Media & Interface Styles', desc:'Download PPT covering WIMP, touch, voice, gesture, and multimodal interfaces.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="6"][data-topic="evaluation"]', tab:'slides' },
  { week:'7', date:'2026-02-23', topic:'ucd', title:'Slides: Design & TCUID & UCD', desc:'Download PPT covering TCUID and UCD principles and methods.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="7"][data-topic="accessibility"]', tab:'slides' },
  { week:'8', date:'2026-03-02', topic:'heuristics', title:'Slides: Heuristics & Design Guidelines', desc:'Download PPT covering Nielsen\'s 10 heuristics and UI best practices.', section:'Lecture Slides', targetId:'resources', targetSelector:'.resource-card[data-week="8"][data-topic="design"]', tab:'slides' },

  // YOUTUBE VIDEOS - Matches your video panel
  { week:'1', date:'2026-01-12', topic:'usability', title:'YouTube: What is HCI?', desc:'Full recorded lecture covering the history and scope of HCI as a field.', section:'Videos', targetId:'resources', targetSelector:'.video-card[data-week="1"][data-topic="usability"]', tab:'videos' },
  { week:'2', date:'2026-01-19', topic:'cognitive', title:'YouTube: Human Information Processing Model', desc:'Explores the Human Information Processing Model and its application to user-centered design.', section:'Videos', targetId:'resources', targetSelector:'.video-card[data-week="2"][data-topic="cognitive"]', tab:'videos' },
  { week:'3', date:'2026-01-26', topic:'computer', title:'YouTube: Visual Perception, Gestalt Laws & Sensory Information Processing', desc:'Explains Visual Perception and Sensory Information Processing in the context of HCI.', section:'Videos', targetId:'resources', targetSelector:'.video-card[data-week="3"][data-topic="research"]', tab:'videos' },
  { week:'4', date:'2026-02-02', topic:'interaction', title:'YouTube: Human Information Processing & LTM', desc:'Discusses Human Information Processing and the role of Long-Term Memory (LTM) in HCI.', section:'Videos', targetId:'resources', targetSelector:'.video-card[data-week="4"][data-topic="design"]', tab:'videos' },
  { week:'5', date:'2026-02-09', topic:'ergonomics', title:'YouTube: Interactivity in HCI', desc:'Focuses on Interactivity in HCI and design considerations for user-system interaction.', section:'Videos', targetId:'resources', targetSelector:'.video-card[data-week="5"][data-topic="prototyping"]', tab:'videos' },
  { week:'6', date:'2026-02-16', topic:'media', title:'YouTube: Display Devices', desc:'Explains Display Devices, their working principles, and applications in computing.', section:'Videos', targetId:'resources', targetSelector:'.video-card[data-week="6"][data-topic="evaluation"]', tab:'videos' },

  // BOOKS
  { week:'1', date:'2026-01-12', topic:'usability', title:'Book: Interaction Design', desc:'Sharp, Rogers & Preece — Primary textbook, 5th Edition, Wiley 2019.', section:'Books', targetId:'books', targetSelector:'.book-card:first-child' },
  { week:'1', date:'2026-01-12', topic:'design', title:'Book: Design of Everyday Things', desc:'Don Norman — Foundational read on affordances and human-centered design.', section:'Books', targetId:'books', targetSelector:'.book-card:nth-child(2)' },
  { week:'1', date:'2026-01-12', topic:'cognitive', title:'Book: Designing with the Mind in Mind', desc:'Jeff Johnson — UI guidelines grounded in cognitive science.', section:'Books', targetId:'books', targetSelector:'.book-card:nth-child(3)' },
  { week:'1', date:'2026-01-12', topic:'research', title:'Book: Observing the User Experience', desc:'Goodman, Kuniavsky & Moed — User research techniques guide.', section:'Books', targetId:'books', targetSelector:'.book-card:nth-child(4)' },
];

// Topic mapping for display and filtering
const topicLabels = {
  'usability': 'HCI Introduction',
  'cognitive': 'Human Information Processing',
  'computer': 'The Computer in HCI',
  'interaction': 'The Interaction Model',
  'ergonomics': 'Ergonomics & Workspace Design',
  'media': 'Media & Interface Styles',
  'ucd': 'Design Process, TCUID & UCD',
  'heuristics': 'Heuristics & Design Guidelines',
  'design': 'Design Principles',
  'research': 'User Research',
  'prototyping': 'Prototyping',
  'evaluation': 'Evaluation',
  'accessibility': 'Accessibility'
};

// ── FUNCTION TO SCROLL TO ELEMENT AND HIGHLIGHT ───────
function scrollToElement(targetSelector, targetId, tabName = null) {
  // Close search overlay first
  document.getElementById('searchOverlay').classList.remove('open');
  
  // If there's a specific tab to activate (for resources)
  if (tabName && targetId === 'resources') {
    // Activate the correct tab
    const tabButton = document.querySelector(`.res-tab[data-tab="${tabName}"]`);
    if (tabButton) {
      document.querySelectorAll('.res-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.res-panel').forEach(p => p.classList.remove('active'));
      tabButton.classList.add('active');
      document.getElementById(`tab-${tabName}`).classList.add('active');
    }
  }
  
  // Scroll to the section
  const section = document.getElementById(targetId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Find and highlight the specific element
    setTimeout(() => {
      const targetElement = document.querySelector(targetSelector);
      if (targetElement) {
        // Remove any existing highlights
        document.querySelectorAll('.search-highlight').forEach(el => {
          el.classList.remove('search-highlight');
          el.style.transition = 'all 0.3s ease';
        });
        
        // Add highlight class
        targetElement.classList.add('search-highlight');
        
        // Scroll a bit more to ensure element is visible
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Remove highlight after 3 seconds
        setTimeout(() => {
          targetElement.classList.remove('search-highlight');
        }, 3000);
      }
    }, 500);
  }
}

// ── SEARCH OVERLAY TOGGLE ─────────────────────────────
const searchToggle  = document.getElementById('searchToggle');
const searchClose   = document.getElementById('searchClose');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput   = document.getElementById('searchInput');

searchToggle.addEventListener('click',  () => { searchOverlay.classList.add('open'); searchInput.focus(); });
searchClose.addEventListener('click',   () => searchOverlay.classList.remove('open'));
searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) searchOverlay.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') searchOverlay.classList.remove('open'); });

// ── LIVE SEARCH + FILTERS ─────────────────────────────
function runSearch() {
  const query   = searchInput.value.toLowerCase().trim();
  const week    = document.getElementById('filterWeek').value;
  const dateVal = document.getElementById('filterDate').value;
  const topic   = document.getElementById('filterTopic').value;
  const resultsEl = document.getElementById('searchResults');

  let results = searchData.filter(item => {
    const matchQuery = !query ||
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query)  ||
      item.section.toLowerCase().includes(query);
    const matchWeek  = !week  || item.week  === week;
    const matchDate  = !dateVal || item.date === dateVal;
    const matchTopic = !topic || item.topic === topic;
    return matchQuery && matchWeek && matchDate && matchTopic;
  });

  if (!query && !week && !dateVal && !topic) {
    resultsEl.innerHTML = '<div class="no-results">Start typing or apply a filter to search course content.</div>';
    return;
  }

  if (results.length === 0) {
    resultsEl.innerHTML = '<div class="no-results">No results found. Try different keywords or filters.</div>';
    return;
  }

  resultsEl.innerHTML = results.map((r, index) => `
    <div class="search-result-item" data-result-index="${index}">
      <div class="sr-meta">${r.section} · Week ${r.week} · ${r.date}</div>
      <div class="sr-title">${highlight(r.title, query)}</div>
      <div class="sr-desc">${highlight(r.desc, query)}</div>
    </div>
  `).join('');

  // Add click event listeners to each result
  document.querySelectorAll('.search-result-item').forEach((item, idx) => {
    item.addEventListener('click', () => {
      const result = results[idx];
      if (result) {
        scrollToElement(result.targetSelector, result.targetId, result.tab);
      }
    });
  });
}

function highlight(text, query) {
  if (!query) return text;
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:#d5ecff;border-radius:3px;padding:0 2px">$1</mark>');
}

// Event listeners for filters
searchInput.addEventListener('input', runSearch);
document.getElementById('applyFilters').addEventListener('click', runSearch);
document.getElementById('clearFilters').addEventListener('click', () => {
  searchInput.value = '';
  document.getElementById('filterWeek').value  = '';
  document.getElementById('filterDate').value  = '';
  document.getElementById('filterTopic').value = '';
  document.getElementById('searchResults').innerHTML = '<div class="no-results">Start typing or apply a filter to search course content.</div>';
});

// Initial state
document.getElementById('searchResults').innerHTML =
  '<div class="no-results">Start typing or apply a filter to search course content.</div>';