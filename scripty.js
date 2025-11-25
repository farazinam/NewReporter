// --- CONFIGURATION ---
const INITIAL_CARDS_TO_SHOW = 6;
const CARDS_TO_LOAD_PER_CLICK = 3;


// LIVE CLOCK & DATE 
function updateClock() {
    const now = new Date();
    document.getElementById('clock').textContent = now.toLocaleTimeString('en-US');
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
setInterval(updateClock, 1000);
updateClock();


// DARK MODE TOGGLE
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('.dark-toggle i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// --- NEWS CARD CLICK FUNCTIONALITY (Sabse Important) ---
function makeCardsClickable() {
    // 1. Top Stories cards ko clickable banao
    const newsCards = document.querySelectorAll('.news-card');
    
    newsCards.forEach(card => {
        const linkElement = card.querySelector('a');
        
        if (linkElement) {
            card.addEventListener('click', (e) => {
                // Check karte hain agar click 'Read More' link ya uske icon par nahi hua
                // Agar click poore card par hua hai, to link kholo
                if (!e.target.closest('a')) {
                    // linkElement.href = 'full-story-education.html' jaisa link hoga
                    window.open(linkElement.href, linkElement.target || '_self');
                }
            });
        }
    });

    // 2. Featured Article ko bhi clickable banao
    const featuredArticle = document.querySelector('.featured-article');
    const featuredLinkElement = featuredArticle ? featuredArticle.querySelector('a') : null;
    
    if (featuredLinkElement) {
        featuredArticle.addEventListener('click', (e) => {
            // Check karte hain agar click 'Read Full Story' link ya uske icon par nahi hua
            if (!e.target.closest('a')) {
                window.open(featuredLinkElement.href, featuredLinkElement.target || '_self');
            }
        });
    }
}


// Apply saved theme and setup on load
window.onload = function() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        document.querySelector('.dark-toggle i').classList.remove('fa-moon');
        document.querySelector('.dark-toggle i').classList.add('fa-sun');
    }
    // Initial card display setup
    initialCardDisplay();
    // Cards ko clickable banao
    makeCardsClickable(); 
};


// SEARCH NEWS
function searchNews() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.news-card');
    let visibleCount = 0;

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const matches = text.includes(input);

        card.style.display = matches ? 'block' : 'none';

        if (matches) {
            visibleCount++;
        }
    });

    document.getElementById('loadMoreBtn').style.display = (input === "" && visibleCount > INITIAL_CARDS_TO_SHOW) ? 'block' : 'none';
}


// CATEGORY FILTER
function filterCategory(category) {
    // Search ko clear kar dein taki filtering sahi ho
    document.getElementById('searchInput').value = "";
    
    // Filtering aur Pagination ko reset karein
    initialCardDisplay(category);
}


// PAGINATION: INITIAL CARD DISPLAY
function initialCardDisplay(currentCategory = 'all') {
    const cards = document.querySelectorAll('.news-card');
    let categoryCount = 0;
    
    cards.forEach((card, index) => {
        if (currentCategory === 'all' || card.dataset.category === currentCategory) {
            if (categoryCount < INITIAL_CARDS_TO_SHOW) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
            categoryCount++;
        } else {
            card.style.display = 'none';
        }
    });

    const btn = document.getElementById('loadMoreBtn');
    if (categoryCount > INITIAL_CARDS_TO_SHOW) {
        btn.style.display = 'block';
        btn.dataset.loaded = INITIAL_CARDS_TO_SHOW;
    } else {
        btn.style.display = 'none';
    }
}


// PAGINATION: LOAD MORE NEWS
function loadMoreNews() {
    const cards = document.querySelectorAll('.news-card');
    const btn = document.getElementById('loadMoreBtn');
    let loadedCount = parseInt(btn.dataset.loaded);
    let cardsShown = 0;
    
    const currentCategory = document.getElementById('categorySelect').value;
    
    cards.forEach(card => {
        if ((currentCategory === 'all' || card.dataset.category === currentCategory) && card.style.display === 'none') {
            if (cardsShown < CARDS_TO_LOAD_PER_CLICK) {
                card.style.display = 'block';
                cardsShown++;
            }
        }
    });

    loadedCount += cardsShown;
    btn.dataset.loaded = loadedCount;

    const remainingCards = Array.from(cards).filter(card => 
        (currentCategory === 'all' || card.dataset.category === currentCategory) && card.style.display === 'none'
    ).length;

    if (remainingCards === 0) {
        btn.style.display = 'none';
    }
}
