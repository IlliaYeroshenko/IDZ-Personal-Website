// Перемикач теми
const themeButton = document.querySelector('#theme-btn');

if (themeButton) {
    const savedTheme = localStorage.getItem('siteTheme');

    if (savedTheme) {
        document.body.className = savedTheme;
        themeButton.textContent = savedTheme === 'dark-theme' ? 'Світла тема' : 'Темна тема';
    }

    themeButton.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.className = 'light-theme';
            themeButton.textContent = 'Темна тема';
            localStorage.setItem('siteTheme', 'light-theme');
        } else {
            document.body.className = 'dark-theme';
            themeButton.textContent = 'Світла тема';
            localStorage.setItem('siteTheme', 'dark-theme');
        }
    });
}


// Слайд-шоу про Канаду
const slideImage = document.querySelector('#slide-img');
const slideCaption = document.querySelector('#slide-caption');
const prevButton = document.querySelector('#prev-btn');
const nextButton = document.querySelector('#next-btn');

const slides = [
    {
        src: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80',
        caption: 'Торонто — одне з найбільших міст Канади.'
    },
    {
        src: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1200&q=80',
        caption: 'Канада відома своєю природою, горами та озерами.'
    },
    {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        caption: 'Канада поєднує сучасні міста та спокійні природні місця.'
    }
];

let currentSlide = 0;

function showSlide(index) {
    if (!slideImage || !slideCaption) {
        return;
    }

    slideImage.src = slides[index].src;
    slideCaption.textContent = slides[index].caption;
}

if (prevButton && nextButton) {
    prevButton.addEventListener('click', () => {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    });

    nextButton.addEventListener('click', () => {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    });

    showSlide(currentSlide);
}
