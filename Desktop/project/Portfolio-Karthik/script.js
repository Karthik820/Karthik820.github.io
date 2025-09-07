document.addEventListener('DOMContentLoaded', () => {
    const themeSwitchWrapper = document.querySelector('.theme-switch-wrapper');
    const themeIcon = document.getElementById('theme-icon');
    const root = document.documentElement;

    themeSwitchWrapper.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        if (currentTheme === 'light') {
            root.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            root.setAttribute('data-theme', 'light');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    });
});