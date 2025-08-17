(function () {
    // Theme handling
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const stored = localStorage.getItem('theme');
    const initial = stored || (prefersDark ? 'dark' : 'light');
    setTheme(initial);

    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-bs-theme');
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
        const icon = document.getElementById('themeIcon');
        if (icon) icon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
    }
})();

(function () {
    // Filtering
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('.card[data-category]');
    const noResults = document.getElementById('noResults');
    let activeCategory = 'all';

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-filter') || 'all';
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    function applyFilters() {
        const q = (searchInput?.value || '').trim().toLowerCase();
        let shown = 0;
        cards.forEach(card => {
            const cat = card.getAttribute('data-category');
            const text = card.textContent?.toLowerCase() || '';
            const matchesCategory = activeCategory === 'all' || cat === activeCategory;
            const matchesText = q === '' || text.includes(q);
            const visible = matchesCategory && matchesText;
            card.parentElement?.classList.toggle('d-none', !visible);
            if (visible) shown++;
        });
        if (noResults) noResults.classList.toggle('d-none', shown !== 0);
    }

    applyFilters();
})();


