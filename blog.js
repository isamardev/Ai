// Blog Page JavaScript

let currentPage = 1;
const articlesPerPage = 6;
let allArticles = [];
let filteredArticles = [];

// Initialize blog page
document.addEventListener('DOMContentLoaded', () => {
    allArticles = getArticles();
    filteredArticles = [...allArticles];
    
    displayFeaturedArticle();
    displayArticles();
    setupEventListeners();
});

// Display featured article
function displayFeaturedArticle() {
    const featured = getFeaturedArticle();
    const container = document.getElementById('featuredArticle');
    
    if (!featured) return;
    
    container.innerHTML = `
        <div class="featured-article-image">
            <img src="${featured.image}" alt="${featured.title}" loading="lazy">
        </div>
        <div class="featured-article-content">
            <span class="featured-badge">${featured.source || 'Featured'}</span>
            <h2 class="featured-article-title">${featured.title}</h2>
            <p class="featured-article-excerpt">${featured.excerpt}</p>
            <div class="featured-article-meta">
                <div class="article-author">
                    <div class="author-avatar" style="background-image: url('${featured.authorAvatar}'); background-size: cover;"></div>
                    <span>${featured.author}</span>
                </div>
                <span>•</span>
                <span>${formatDate(featured.date)}</span>
                <span>•</span>
                <span>${featured.readTime}</span>
                <span>•</span>
                <span>${featured.views || 0} views</span>
            </div>
        </div>
    `;
    
    container.onclick = () => {
        window.location.href = `article.html?slug=${featured.slug}`;
    };
}

// Display articles grid
function displayArticles() {
    const container = document.getElementById('articlesGrid');
    const startIndex = 0;
    const endIndex = currentPage * articlesPerPage;
    const articlesToShow = filteredArticles.slice(startIndex, endIndex);
    
    if (articlesToShow.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No articles found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = articlesToShow.map(article => `
        <article class="article-card" data-slug="${article.slug}">
            <div class="article-card-image">
                ${article.trending ? '<span class="article-badge">🔥 Trending</span>' : ''}
                <img src="${article.image}" alt="${article.title}" loading="lazy">
            </div>
            <div class="article-card-content">
                <div class="article-category">${article.categoryLabel}</div>
                <h3 class="article-card-title">${article.title}</h3>
                <p class="article-card-excerpt">${article.excerpt}</p>
                <div class="article-card-meta">
                    <span class="article-date">📅 ${formatDate(article.date)}</span>
                    <span class="article-read-time">⏱️ ${article.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.article-card').forEach(card => {
        card.onclick = () => {
            const slug = card.dataset.slug;
            window.location.href = `article.html?slug=${slug}`;
        };
    });
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (endIndex >= filteredArticles.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Load more articles
function loadMoreArticles() {
    currentPage++;
    displayArticles();
}

// Setup event listeners
function setupEventListeners() {
    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', debounce((e) => {
        filterArticles(e.target.value, document.getElementById('categoryFilter').value);
    }, 300));
    
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.addEventListener('change', (e) => {
        filterArticles(searchInput.value, e.target.value);
    });
    
    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.addEventListener('click', loadMoreArticles);
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing! We'll send updates to ${email}`);
        e.target.reset();
    });
}

// Filter articles
function filterArticles(searchTerm, category) {
    currentPage = 1;
    
    filteredArticles = allArticles.filter(article => {
        const matchesSearch = searchTerm === '' || 
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCategory = category === 'all' || article.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    displayArticles();
}

// Utility function: Debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Add smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

