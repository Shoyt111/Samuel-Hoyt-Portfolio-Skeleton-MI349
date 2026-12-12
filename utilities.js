const themeToggle = document.getElementById('theme-toggle');
const themeSlogan = document.getElementById('theme-slogan');

const themes = {
    dark: {
        background: '#050505',
        text: '#FFD60A',
        secondaryBackground: '#464646',
        accentShadow: 'rgba(255, 214, 10, .65)',
        colorScheme: 'dark'
    },
    light: {
        background: '#fdfcf8',
        text: '#31572C',
        secondaryBackground: '#ede8d9',
        accentShadow: 'rgba(49, 87, 44, .35)',
        colorScheme: 'light'
    }
};

function applyTheme(theme) {
    const palette = themes[theme];
    const root = document.documentElement;

    root.style.setProperty('--primary-bg', palette.background);
    root.style.setProperty('--primary-text', palette.text);
    root.style.setProperty('--secondary-text', palette.text);
    root.style.setProperty('--highlight', palette.background);
    root.style.setProperty('--secondary-bg', palette.secondaryBackground);
    root.style.setProperty('--accent-shadow', palette.accentShadow);
    root.style.setProperty('color-scheme', palette.colorScheme);
    document.body.dataset.theme = theme;
    themeSlogan.textContent = theme === 'dark' ? 'GO GREEN!' : 'GO WHITE!';
    themeSlogan.dataset.theme = theme;

    document.querySelector('meta[name="theme-color"]').setAttribute('content', palette.background);
    themeToggle.textContent = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
    themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
    localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
});
