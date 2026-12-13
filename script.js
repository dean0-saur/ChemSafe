const dropdowns = document.querySelectorAll('.guide-dropdown, .order-dropdown');
const canHover = window.matchMedia('(hover: hover)');

dropdowns.forEach(d => {
d.addEventListener('mouseenter', () => { if (canHover.matches) d.open = true; });
d.addEventListener('mouseleave', () => { if (canHover.matches) d.open = false; });

d.querySelector('summary').addEventListener('click', e => {
    if (canHover.matches) { e.preventDefault(); d.open = true; }
});

d.addEventListener('toggle', () => {
    if (d.open) dropdowns.forEach(o => { if (o !== d) o.open = false; });
});
});

document.addEventListener('click', e => {
dropdowns.forEach(d => { if (!d.contains(e.target)) d.open = false; });
});