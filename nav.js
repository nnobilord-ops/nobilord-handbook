// NOBILORD handbook: the side menu on every page (one list, so pages never drift apart), and the diagrams.
const PAGES = [
  ['Overview', [['index.html', 'Start here']]],
  ['How it works', [
    ['accounts.html', 'Accounts, identity and applications'],
    ['offers.html', 'Personalities, offers and discovery'],
    ['bookings.html', 'One-to-one bookings'],
    ['events.html', 'Group events'],
    ['online.html', 'Online meetings, events and calls'],
    ['money.html', 'Payments, refunds and payouts'],
    ['membership.html', 'Privilege membership'],
    ['messaging.html', 'Messages and notifications'],
    ['trust-safety.html', 'Trust and safety'],
    ['privacy-legal.html', 'Privacy and legal'],
    ['platform.html', 'Places, feature rules and operations'],
  ]],
  ['Staff', [['admin.html', 'The admin dashboard'], ['roles.html', 'Staff roles and permissions']]],
  ['Reference', [['decisions.html', 'Every decision'], ['tickets.html', 'Where each ticket stands']]],
];
(function () {
  const here = location.pathname.split('/').pop() || 'index.html';
  const nav = document.querySelector('nav.side');
  if (nav) {
    let html = '<a class="brand" href="index.html">NOBILORD</a><div class="sub">How the product works</div><button class="menu-toggle" type="button">Menu</button>';
    for (const [group, items] of PAGES) {
      html += `<div class="group">${group}</div><ul>`;
      for (const [href, label] of items) html += `<li><a href="${href}"${href === here ? ' aria-current="page"' : ''}>${label}</a></li>`;
      html += '</ul>';
    }
    nav.innerHTML = html;
    nav.querySelector('.menu-toggle').addEventListener('click', () => nav.classList.toggle('open'));
  }
  if (window.mermaid) {
    const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    window.mermaid.initialize({ startOnLoad: true, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict', flowchart: { htmlLabels: true, curve: 'basis' } });
  }
})();
