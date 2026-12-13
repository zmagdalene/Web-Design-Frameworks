const section = document.getElementById('theme-section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            section.classList.add('bg-black');
            section.classList.add('text-white');
            section.classList.remove('bg-primary');
        } else {
            section.classList.remove('bg-black');
            section.classList.remove('text-white');
            section.classList.add('bg-primary');
        }
    });
}, {
    threshold: 0.3
});

if (section) {
    observer.observe(section);
}

function updateLogo() {
    const theme = document.body.dataset.theme;
    const logo = document.getElementById("logo");

    if (!logo) return;

    if (theme === "light") {
        logo.src = "images/logo.svg";
    } else {
        logo.src = "images/logo_dark.svg";
    }
}

function changeTheme(theme) {
    document.body.setAttribute('data-theme', theme);

    updateLogo();
}