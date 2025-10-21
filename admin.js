// Admin Panel JavaScript

// Sample trending topics (In production, you would fetch these from APIs)
const googleTrendingTopics = [
    {
        topic: "AI Marketing Automation 2025",
        searchVolume: "500K+",
        description: "Artificial Intelligence is transforming marketing automation with predictive analytics and personalization"
    },
    {
        topic: "Voice Search SEO Optimization",
        searchVolume: "350K+",
        description: "Voice search is becoming dominant - optimize content for conversational queries"
    },
    {
        topic: "Sustainable Marketing Strategies",
        searchVolume: "280K+",
        description: "Eco-conscious consumers demand sustainable business practices and transparent marketing"
    },
    {
        topic: "Web3 Marketing Trends",
        searchVolume: "220K+",
        description: "Blockchain, NFTs, and decentralized marketing are reshaping digital strategies"
    },
    {
        topic: "Interactive Content Marketing",
        searchVolume: "190K+",
        description: "Quizzes, polls, and interactive experiences boost engagement significantly"
    }
];

const twitterTrendingHashtags = [
    {
        hashtag: "#DigitalTransformation",
        tweets: "2.3M",
        description: "Companies are accelerating digital adoption across all business functions"
    },
    {
        hashtag: "#ContentMarketing",
        tweets: "1.8M",
        description: "Content remains king - storytelling and value-driven content strategies"
    },
    {
        hashtag: "#SocialMediaMarketing",
        tweets: "1.5M",
        description: "Social platforms evolving with new features and advertising opportunities"
    },
    {
        hashtag: "#InfluencerMarketing",
        tweets: "950K",
        description: "Micro and nano-influencers delivering higher ROI than celebrity endorsements"
    },
    {
        hashtag: "#MarketingAutomation",
        tweets: "820K",
        description: "Automating repetitive tasks to focus on strategy and creativity"
    }
];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    loadArticlesList();
    loadTrendingTopics();
    setupFormHandlers();
    
    // Auto-generate slug from title
    document.getElementById('title').addEventListener('input', (e) => {
        const slug = e.target.value
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
        document.getElementById('slug').value = slug;
    });
});

// Switch tabs
function switchTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.admin-panel').forEach(panel => panel.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(`${tabName}Panel`).classList.add('active');
}

// Update statistics
function updateStats() {
    const articles = getArticles();
    const allComments = JSON.parse(localStorage.getItem('articleComments') || '{}');
    
    const totalArticles = articles.length;
    const totalViews = articles.reduce((sum, article) => sum + (article.views || 0), 0);
    const totalComments = Object.values(allComments).reduce((sum, comments) => sum + comments.length, 0);
    const trendingArticles = articles.filter(article => article.trending).length;
    
    document.getElementById('totalArticles').textContent = totalArticles;
    document.getElementById('totalViews').textContent = totalViews;
    document.getElementById('totalComments').textContent = totalComments;
    document.getElementById('trendingArticles').textContent = trendingArticles;
}

// Load articles list
function loadArticlesList() {
    const articles = getArticles();
    const container = document.getElementById('articlesList');
    
    if (articles.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No articles yet. Create your first article!</p>';
        return;
    }
    
    container.innerHTML = articles.map(article => `
        <div class="article-item">
            <div class="article-item-info">
                <div class="article-item-title">${article.title}</div>
                <div class="article-item-meta">
                    ${article.author} • ${article.date} • ${article.views || 0} views
                    ${article.trending ? ' • 🔥 Trending' : ''}
                    ${article.featured ? ' • ⭐ Featured' : ''}
                </div>
            </div>
            <div class="article-item-actions">
                <button class="action-btn btn-primary" onclick="viewArticle('${article.slug}')">View</button>
                <button class="action-btn btn-secondary" onclick="deleteArticle(${article.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Load trending topics
function loadTrendingTopics() {
    // Google Trends
    const googleContainer = document.getElementById('googleTrends');
    googleContainer.innerHTML = googleTrendingTopics.map((trend, index) => `
        <div class="trend-item" onclick="useTrendingTopic('google', ${index})">
            <h4>🔍 ${trend.topic}</h4>
            <p>${trend.description}</p>
            <small style="color: var(--primary-color);">📊 ${trend.searchVolume} monthly searches</small>
        </div>
    `).join('');
    
    // Twitter Trends
    const twitterContainer = document.getElementById('twitterTrends');
    twitterContainer.innerHTML = twitterTrendingHashtags.map((trend, index) => `
        <div class="trend-item" onclick="useTrendingTopic('twitter', ${index})">
            <h4>𝕏 ${trend.hashtag}</h4>
            <p>${trend.description}</p>
            <small style="color: var(--primary-color);">💬 ${trend.tweets} tweets</small>
        </div>
    `).join('');
}

// Use trending topic to create article
function useTrendingTopic(source, index) {
    switchTab('create');
    document.querySelectorAll('.admin-tab')[0].classList.add('active');
    
    let trend, category, sourceLabel;
    
    if (source === 'google') {
        trend = googleTrendingTopics[index];
        category = 'trending';
        sourceLabel = 'Google Trends';
        
        // Populate form
        document.getElementById('title').value = trend.topic;
        document.getElementById('slug').value = trend.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        document.getElementById('excerpt').value = trend.description + '. Learn the latest strategies and insights to stay ahead of the competition.';
        document.getElementById('category').value = category;
        document.getElementById('source').value = sourceLabel;
        document.getElementById('trending').checked = true;
        
        // Generate SEO-optimized content
        document.getElementById('content').value = generateArticleContent(trend.topic, trend.description, source);
        
    } else {
        trend = twitterTrendingHashtags[index];
        category = 'twitter';
        sourceLabel = 'Twitter Trends';
        
        // Populate form
        document.getElementById('title').value = `${trend.hashtag}: Latest Marketing Insights`;
        document.getElementById('slug').value = trend.hashtag.replace('#', '').toLowerCase() + '-marketing-insights';
        document.getElementById('excerpt').value = trend.description + '. Discover what marketers are discussing and how to leverage these trends.';
        document.getElementById('category').value = category;
        document.getElementById('source').value = sourceLabel;
        document.getElementById('trending').checked = true;
        
        // Generate SEO-optimized content
        document.getElementById('content').value = generateArticleContent(trend.hashtag, trend.description, source);
    }
    
    // Set default image
    document.getElementById('image').value = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    alert('Article template created! Review and customize the content before publishing.');
}

// Generate SEO-optimized article content
function generateArticleContent(title, description, source) {
    const keywords = title.split(' ').filter(word => word.length > 3);
    
    return `
<h2>Understanding ${title}</h2>
<p>${description}. In today's competitive digital landscape, staying ahead of these trends is crucial for business success.</p>

<img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop" alt="${title}" />

<h3>Why This Trend Matters</h3>
<p>Businesses that embrace ${title.toLowerCase()} are seeing remarkable results. Industry leaders report increased engagement, higher conversion rates, and improved ROI when implementing these strategies effectively.</p>

<h3>Key Strategies for Success</h3>
<ul>
    <li><strong>Data-Driven Approach:</strong> Use analytics to understand your audience and optimize campaigns based on real insights.</li>
    <li><strong>Personalization:</strong> Tailor your messaging to individual customer preferences and behaviors.</li>
    <li><strong>Automation:</strong> Leverage technology to scale your efforts while maintaining quality.</li>
    <li><strong>Continuous Testing:</strong> A/B test everything and iterate based on performance data.</li>
</ul>

<h3>Implementation Best Practices</h3>
<p>Start small with a pilot program. Test your approach with a segment of your audience before rolling out to everyone. Measure results consistently and adjust your strategy based on what the data tells you.</p>

<img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop" alt="Marketing Analytics" />

<h3>Common Mistakes to Avoid</h3>
<ol>
    <li>Jumping in without a clear strategy or goals</li>
    <li>Ignoring data and making decisions based on assumptions</li>
    <li>Not allocating sufficient resources for proper execution</li>
    <li>Failing to adapt and optimize based on results</li>
</ol>

<h3>The Future Outlook</h3>
<p>As ${title.toLowerCase()} continues to evolve, businesses that stay informed and adapt quickly will gain significant competitive advantages. The key is to start now, learn continuously, and remain flexible in your approach.</p>

<p>Ready to implement these strategies in your business? Start by defining clear objectives, understanding your current position, and creating an actionable roadmap for success.</p>
`.trim();
}

// Setup form handlers
function setupFormHandlers() {
    document.getElementById('articleForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get category label
        const categorySelect = document.getElementById('category');
        const categoryValue = categorySelect.value;
        const categoryLabel = categorySelect.options[categorySelect.selectedIndex].text;
        
        const article = {
            title: document.getElementById('title').value,
            slug: document.getElementById('slug').value,
            excerpt: document.getElementById('excerpt').value,
            category: categoryValue,
            categoryLabel: categoryLabel,
            image: document.getElementById('image').value,
            author: document.getElementById('author').value,
            authorAvatar: 'https://i.pravatar.cc/100?img=' + Math.floor(Math.random() * 70),
            readTime: document.getElementById('readTime').value,
            trending: document.getElementById('trending').checked,
            featured: document.getElementById('featured').checked,
            source: document.getElementById('source').value || 'Industry Insights',
            content: document.getElementById('content').value
        };
        
        // Add article
        addArticle(article);
        
        // Reset form
        e.target.reset();
        
        // Update stats and list
        updateStats();
        loadArticlesList();
        
        alert('Article published successfully! 🎉');
        
        // Switch to manage tab
        switchTab('manage');
        document.querySelectorAll('.admin-tab')[1].classList.add('active');
    });
}

// Insert HTML helper for editor
function insertHTML(openTag, closeTag) {
    const textarea = document.getElementById('content');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    
    const newText = text.substring(0, start) + openTag + selectedText + closeTag + text.substring(end);
    textarea.value = newText;
    
    // Set cursor position
    textarea.selectionStart = textarea.selectionEnd = start + openTag.length + selectedText.length + closeTag.length;
    textarea.focus();
}

// Insert image
function insertImage() {
    const url = prompt('Enter image URL:');
    if (url) {
        insertHTML(`<img src="${url}" alt="Article image" />`, '');
    }
}

// View article
function viewArticle(slug) {
    window.open(`article.html?slug=${slug}`, '_blank');
}

// Delete article
function deleteArticle(id) {
    if (!confirm('Are you sure you want to delete this article?')) {
        return;
    }
    
    const articles = getArticles();
    const updatedArticles = articles.filter(article => article.id !== id);
    localStorage.setItem('blogArticles', JSON.stringify(updatedArticles));
    
    updateStats();
    loadArticlesList();
    
    alert('Article deleted successfully!');
}

// ============================================
// AI AUTO-GENERATION FUNCTIONS
// ============================================

// Quick generate articles
async function quickGenerateArticles() {
    const count = parseInt(document.getElementById('quickGenCount').value) || 3;
    const button = event.target;
    const originalText = button.textContent;
    
    button.disabled = true;
    button.textContent = '🤖 Generating...';
    
    try {
        const articles = await autoBlogManager.generateMultipleArticles(count);
        
        // Update log
        addToGenerationLog(`✅ Successfully generated ${articles.length} articles`, 'success');
        
        // Update UI
        updateStats();
        loadArticlesList();
        
        // Show success message
        alert(`🎉 Successfully generated ${articles.length} AI-powered articles!\n\nCheck the "Manage Articles" tab to view them.`);
        
    } catch (error) {
        console.error('Generation error:', error);
        addToGenerationLog(`❌ Error: ${error.message}`, 'error');
        alert('Failed to generate articles. Please try again.');
    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
}

// Toggle auto-pilot mode
function toggleAutoPilot() {
    const settings = JSON.parse(localStorage.getItem('autoBlogSettings') || '{}');
    const button = document.getElementById('autoPilotBtn');
    const status = document.getElementById('autoStatus');
    
    if (settings.enabled) {
        // Stop auto-pilot
        autoBlogManager.stopAutoGeneration();
        button.textContent = '▶️ Start Auto-Pilot';
        button.classList.remove('btn-primary');
        button.classList.add('btn-secondary');
        status.textContent = 'Inactive';
        status.style.color = 'var(--text-secondary)';
        addToGenerationLog('🛑 Auto-Pilot mode deactivated', 'info');
    } else {
        // Start auto-pilot with selected mode
        const mode = document.getElementById('generationMode').value;
        const articlesPerRun = parseInt(document.getElementById('articlesPerDay').value) || 3;
        
        autoBlogManager.startAutoGeneration(articlesPerRun, 0, mode);
        
        button.textContent = '⏸️ Stop Auto-Pilot';
        button.classList.remove('btn-secondary');
        button.classList.add('btn-primary');
        status.textContent = 'Active (' + mode.toUpperCase() + ')';
        status.style.color = 'var(--secondary-color)';
        
        const modeText = {
            'realtime': 'every minute',
            'turbo': 'every 5 minutes',
            'hourly': 'every hour',
            'daily': 'every 24 hours'
        };
        
        addToGenerationLog(`🚀 Auto-Pilot activated in ${mode.toUpperCase()} mode! Generating ${modeText[mode]}`, 'success');
    }
}

// Refresh trends
async function refreshTrends() {
    const button = event.target;
    const originalText = button.textContent;
    
    button.disabled = true;
    button.textContent = '🔄 Refreshing...';
    
    try {
        const trendDiscovery = new TrendDiscovery();
        const googleTrends = await trendDiscovery.fetchGoogleTrends();
        const twitterTrends = await trendDiscovery.fetchTwitterTrends();
        
        addToGenerationLog(`🔍 Found ${googleTrends.length + twitterTrends.length} new trending topics`, 'info');
        
        // Reload trends display
        loadTrendingTopics();
        
        alert('✅ Trends refreshed! Check the "Trending Topics" tab to see them.');
    } catch (error) {
        console.error('Refresh error:', error);
        alert('Failed to refresh trends. Please try again.');
    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
}

// Save settings
function saveSettings() {
    const settings = {
        generationMode: document.getElementById('generationMode').value,
        articlesPerDay: parseInt(document.getElementById('articlesPerDay').value) || 3,
        imageGeneration: document.getElementById('imageGeneration').value,
        contentStyle: document.getElementById('contentStyle').value,
        autoPublish: document.getElementById('autoPublish').value === 'yes'
    };
    
    localStorage.setItem('aiSettings', JSON.stringify(settings));
    
    const modeEmoji = {
        'realtime': '🚀',
        'turbo': '⚡',
        'hourly': '⏰',
        'daily': '📅'
    };
    
    addToGenerationLog(`💾 Settings saved: ${modeEmoji[settings.generationMode]} ${settings.generationMode.toUpperCase()} mode, ${settings.imageGeneration} images`, 'success');
    alert('✅ Settings saved successfully!');
}

// Load AI settings
function loadAISettings() {
    const settings = JSON.parse(localStorage.getItem('aiSettings') || '{}');
    
    if (settings.generationMode) {
        document.getElementById('generationMode').value = settings.generationMode;
    }
    if (settings.articlesPerDay) {
        document.getElementById('articlesPerDay').value = settings.articlesPerDay;
    }
    if (settings.imageGeneration) {
        document.getElementById('imageGeneration').value = settings.imageGeneration;
    }
    if (settings.contentStyle) {
        document.getElementById('contentStyle').value = settings.contentStyle;
    }
    if (settings.autoPublish !== undefined) {
        document.getElementById('autoPublish').value = settings.autoPublish ? 'yes' : 'no';
    }
    
    // Update auto-pilot status
    const autoSettings = JSON.parse(localStorage.getItem('autoBlogSettings') || '{}');
    if (autoSettings.enabled) {
        const button = document.getElementById('autoPilotBtn');
        const status = document.getElementById('autoStatus');
        if (button && status) {
            button.textContent = '⏸️ Stop Auto-Pilot';
            button.classList.remove('btn-secondary');
            button.classList.add('btn-primary');
            const mode = autoSettings.mode || 'daily';
            status.textContent = `Active (${mode.toUpperCase()})`;
            status.style.color = 'var(--secondary-color)';
        }
    }
}

// Add to generation log
function addToGenerationLog(message, type = 'info') {
    const log = document.getElementById('generationLog');
    if (!log) return;
    
    const timestamp = new Date().toLocaleTimeString();
    
    const colors = {
        success: 'var(--secondary-color)',
        error: '#ff4444',
        info: 'var(--primary-color)'
    };
    
    const entry = document.createElement('div');
    entry.style.cssText = `
        padding: 0.75rem;
        margin-bottom: 0.5rem;
        background: var(--card-bg);
        border-left: 3px solid ${colors[type]};
        border-radius: 6px;
        font-size: 0.9rem;
    `;
    entry.innerHTML = `
        <span style="color: var(--text-secondary); font-size: 0.8rem;">${timestamp}</span><br>
        <span style="color: ${colors[type]};">${message}</span>
    `;
    
    // Remove placeholder if exists
    const placeholder = log.querySelector('p');
    if (placeholder) {
        log.innerHTML = '';
    }
    
    log.insertBefore(entry, log.firstChild);
    
    // Keep only last 20 entries
    while (log.children.length > 20) {
        log.removeChild(log.lastChild);
    }
}

// Initialize AI features
setTimeout(() => {
    if (document.getElementById('generationLog')) {
        loadAISettings();
        addToGenerationLog('🤖 AI Blog Generation System Ready', 'info');
    }
}, 100);

