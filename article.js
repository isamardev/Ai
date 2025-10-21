// Article Page JavaScript

let currentArticle = null;
let currentArticleId = null;

// Initialize article page
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug');
    
    if (!slug) {
        window.location.href = 'blog.html';
        return;
    }
    
    loadArticle(slug);
    setupCommentForm();
});

// Load article content
function loadArticle(slug) {
    currentArticle = getArticleBySlug(slug);
    
    if (!currentArticle) {
        window.location.href = 'blog.html';
        return;
    }
    
    currentArticleId = currentArticle.id;
    
    // Increment views
    incrementViews(currentArticleId);
    
    // Set page title and meta tags
    document.getElementById('pageTitle').textContent = `${currentArticle.title} | Wizards of Marketing`;
    document.getElementById('metaDescription').content = currentArticle.excerpt;
    document.getElementById('metaKeywords').content = `${currentArticle.categoryLabel}, digital marketing, ${currentArticle.title}`;
    document.getElementById('metaAuthor').content = currentArticle.author;
    
    // Open Graph meta tags
    document.getElementById('ogTitle').content = currentArticle.title;
    document.getElementById('ogDescription').content = currentArticle.excerpt;
    document.getElementById('ogImage').content = currentArticle.image;
    
    // Twitter meta tags
    document.getElementById('twitterTitle').content = currentArticle.title;
    document.getElementById('twitterDescription').content = currentArticle.excerpt;
    document.getElementById('twitterImage').content = currentArticle.image;
    
    // Display article badge
    if (currentArticle.source) {
        document.getElementById('articleBadge').textContent = `📊 ${currentArticle.source}`;
    }
    
    // Display title
    document.getElementById('articleTitle').textContent = currentArticle.title;
    
    // Display meta information
    const metaHTML = `
        <div class="article-author-info">
            <div class="article-author-avatar" style="background-image: url('${currentArticle.authorAvatar}');"></div>
            <div class="article-author-details">
                <div class="article-author-name">${currentArticle.author}</div>
                <div class="article-meta-stats">
                    <span>📅 ${formatDate(currentArticle.date)}</span>
                    <span>•</span>
                    <span>⏱️ ${currentArticle.readTime}</span>
                    <span>•</span>
                    <span>👁️ ${currentArticle.views || 0} views</span>
                </div>
            </div>
        </div>
    `;
    document.getElementById('articleMeta').innerHTML = metaHTML;
    
    // Display featured image
    document.getElementById('articleImage').innerHTML = `
        <img src="${currentArticle.image}" alt="${currentArticle.title}" loading="eager">
    `;
    
    // Display article content
    document.getElementById('articleContent').innerHTML = currentArticle.content;
    
    // Display tags
    displayTags();
    
    // Display author bio
    displayAuthorBio();
    
    // Display related articles
    displayRelatedArticles();
    
    // Load comments
    loadComments();
}

// Display tags
function displayTags() {
    const tags = [
        currentArticle.categoryLabel,
        currentArticle.source,
        'Digital Marketing',
        'Growth'
    ].filter(Boolean);
    
    const tagsHTML = tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    document.getElementById('articleTags').innerHTML = tagsHTML;
}

// Display author bio
function displayAuthorBio() {
    const bioHTML = `
        <div class="author-bio-avatar" style="background-image: url('${currentArticle.authorAvatar}');"></div>
        <div class="author-bio-content">
            <h4>About ${currentArticle.author}</h4>
            <p>Expert digital marketing strategist with over 10 years of experience helping brands achieve exponential growth through data-driven campaigns and innovative automation solutions.</p>
        </div>
    `;
    document.getElementById('authorBio').innerHTML = bioHTML;
}

// Display related articles
function displayRelatedArticles() {
    const allArticles = getArticles();
    const related = allArticles
        .filter(article => 
            article.id !== currentArticleId && 
            (article.category === currentArticle.category || article.trending)
        )
        .slice(0, 3);
    
    const relatedHTML = related.map(article => `
        <div class="related-card" onclick="window.location.href='article.html?slug=${article.slug}'">
            <div class="related-card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
            </div>
            <div class="related-card-content">
                <h4 class="related-card-title">${article.title}</h4>
                <div class="related-card-meta">${formatDate(article.date)} • ${article.readTime}</div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('relatedArticles').innerHTML = relatedHTML;
}

// Setup comment form
function setupCommentForm() {
    const form = document.getElementById('commentForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('commentName').value;
        const email = document.getElementById('commentEmail').value;
        const text = document.getElementById('commentText').value;
        
        const comment = {
            name: name,
            email: email,
            text: text
        };
        
        addComment(currentArticleId, comment);
        
        // Reset form
        form.reset();
        
        // Reload comments
        loadComments();
        
        // Scroll to comments
        document.querySelector('.comments-list').scrollIntoView({ behavior: 'smooth' });
    });
}

// Load and display comments
function loadComments() {
    const comments = getComments(currentArticleId);
    const count = comments.length;
    
    document.getElementById('commentsCount').textContent = `(${count})`;
    
    const container = document.getElementById('commentsList');
    
    if (comments.length === 0) {
        container.innerHTML = `
            <div class="empty-comments">
                <p>No comments yet. Be the first to comment!</p>
            </div>
        `;
        return;
    }
    
    const commentsHTML = comments.map(comment => renderComment(comment)).join('');
    container.innerHTML = commentsHTML;
    
    // Setup reply buttons
    setupReplyButtons();
}

// Render single comment
function renderComment(comment) {
    const initial = comment.name.charAt(0).toUpperCase();
    const timeAgo = getTimeAgo(comment.date);
    
    let repliesHTML = '';
    if (comment.replies && comment.replies.length > 0) {
        repliesHTML = `
            <div class="comment-replies">
                ${comment.replies.map(reply => renderReply(reply)).join('')}
            </div>
        `;
    }
    
    return `
        <div class="comment" data-comment-id="${comment.id}">
            <div class="comment-header">
                <div class="comment-author">
                    <div class="comment-avatar">${initial}</div>
                    <div class="comment-author-info">
                        <div class="comment-author-name">${comment.name}</div>
                        <div class="comment-date">${timeAgo}</div>
                    </div>
                </div>
            </div>
            <div class="comment-text">${comment.text}</div>
            <div class="comment-actions">
                <button class="comment-action-btn reply-btn" data-comment-id="${comment.id}">💬 Reply</button>
            </div>
            <div class="reply-form-container" id="reply-form-${comment.id}" style="display: none;"></div>
            ${repliesHTML}
        </div>
    `;
}

// Render reply
function renderReply(reply) {
    const initial = reply.name.charAt(0).toUpperCase();
    const timeAgo = getTimeAgo(reply.date);
    
    return `
        <div class="reply">
            <div class="comment-header">
                <div class="comment-author">
                    <div class="comment-avatar">${initial}</div>
                    <div class="comment-author-info">
                        <div class="comment-author-name">${reply.name}</div>
                        <div class="comment-date">${timeAgo}</div>
                    </div>
                </div>
            </div>
            <div class="comment-text">${reply.text}</div>
        </div>
    `;
}

// Setup reply buttons
function setupReplyButtons() {
    document.querySelectorAll('.reply-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const commentId = parseInt(e.target.dataset.commentId);
            showReplyForm(commentId);
        });
    });
}

// Show reply form
function showReplyForm(commentId) {
    const container = document.getElementById(`reply-form-${commentId}`);
    
    if (container.style.display === 'block') {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'block';
    container.innerHTML = `
        <div class="reply-form">
            <input type="text" id="reply-name-${commentId}" placeholder="Your Name" required>
            <textarea id="reply-text-${commentId}" placeholder="Your reply..." rows="3" required></textarea>
            <div class="reply-form-actions">
                <button class="btn-primary" onclick="submitReply(${commentId})">Post Reply</button>
                <button class="btn-secondary" onclick="cancelReply(${commentId})">Cancel</button>
            </div>
        </div>
    `;
}

// Submit reply
function submitReply(commentId) {
    const name = document.getElementById(`reply-name-${commentId}`).value;
    const text = document.getElementById(`reply-text-${commentId}`).value;
    
    if (!name || !text) {
        alert('Please fill in all fields');
        return;
    }
    
    const reply = {
        name: name,
        text: text
    };
    
    addReply(currentArticleId, commentId, reply);
    loadComments();
}

// Cancel reply
function cancelReply(commentId) {
    const container = document.getElementById(`reply-form-${commentId}`);
    container.style.display = 'none';
    container.innerHTML = '';
}

// Social sharing functions
function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(currentArticle.title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Link copied to clipboard!');
    });
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };
    
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
            return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
        }
    }
    
    return 'just now';
}

