// Blog Articles Database
// This would normally come from a backend API, but for now we'll use localStorage

const sampleArticles = [
    {
        id: 1,
        title: "AI-Powered Marketing Automation: The Future is Now",
        slug: "ai-powered-marketing-automation",
        excerpt: "Discover how artificial intelligence is revolutionizing marketing automation and helping businesses achieve unprecedented growth rates.",
        category: "ai",
        categoryLabel: "AI & Technology",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
        author: "Sarah Johnson",
        authorAvatar: "https://i.pravatar.cc/100?img=45",
        date: "2025-10-21",
        readTime: "8 min read",
        trending: true,
        featured: true,
        source: "Google Trends",
        views: 1250,
        content: `
            <h2>The Rise of AI in Marketing</h2>
            <p>Artificial Intelligence has fundamentally transformed how businesses approach marketing automation. From predictive analytics to personalized customer experiences, AI is no longer a future concept—it's the present reality.</p>
            
            <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop" alt="AI Marketing Dashboard" />
            
            <h3>Key Benefits of AI Marketing Automation</h3>
            <ul>
                <li><strong>Personalization at Scale:</strong> AI algorithms analyze customer data to deliver hyper-personalized content and product recommendations.</li>
                <li><strong>Predictive Analytics:</strong> Forecast customer behavior and optimize campaigns before they launch.</li>
                <li><strong>24/7 Customer Support:</strong> AI-powered chatbots provide instant responses and support.</li>
                <li><strong>Cost Efficiency:</strong> Automate repetitive tasks and reduce operational costs by up to 40%.</li>
            </ul>
            
            <h3>Real-World Applications</h3>
            <p>Leading companies are already seeing incredible results. E-commerce brands report 35% increase in conversion rates when using AI-driven product recommendations. B2B companies achieve 50% more qualified leads through AI-powered lead scoring.</p>
            
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop" alt="Marketing Analytics" />
            
            <h3>Getting Started with AI Marketing</h3>
            <ol>
                <li>Identify repetitive tasks that consume your team's time</li>
                <li>Choose the right AI tools for your specific needs</li>
                <li>Start small with one automation workflow</li>
                <li>Measure results and scale gradually</li>
            </ol>
            
            <p>The future of marketing is automated, intelligent, and data-driven. Companies that embrace AI now will have a significant competitive advantage in the years to come.</p>
        `
    },
    {
        id: 2,
        title: "Twitter Marketing Trends: What's Working in 2025",
        slug: "twitter-marketing-trends-2025",
        excerpt: "Explore the latest Twitter marketing strategies and trending hashtags that are driving engagement and conversions worldwide.",
        category: "twitter",
        categoryLabel: "Twitter Trends",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
        author: "Marcus Chen",
        authorAvatar: "https://i.pravatar.cc/100?img=13",
        date: "2025-10-20",
        readTime: "6 min read",
        trending: true,
        source: "Twitter Trends",
        views: 980,
        content: `
            <h2>Understanding Twitter's Algorithm in 2025</h2>
            <p>Twitter's algorithm has evolved significantly, prioritizing authentic engagement and meaningful conversations over vanity metrics. Here's what you need to know to succeed.</p>
            
            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=600&fit=crop" alt="Social Media Marketing" />
            
            <h3>Top Trending Hashtags This Week</h3>
            <ul>
                <li>#AIMarketing - 2.3M tweets</li>
                <li>#DigitalTransformation - 1.8M tweets</li>
                <li>#SocialMediaTips - 1.2M tweets</li>
                <li>#ContentStrategy - 950K tweets</li>
            </ul>
            
            <h3>Strategies That Drive Results</h3>
            <p>Brands that focus on community building and authentic storytelling see 3x more engagement than those pushing promotional content. The key is to provide value first, sell second.</p>
        `
    },
    {
        id: 3,
        title: "SEO in 2025: Google's Latest Algorithm Updates",
        slug: "seo-2025-google-algorithm-updates",
        excerpt: "Stay ahead of the curve with insights into Google's newest algorithm changes and how to optimize your content for maximum visibility.",
        category: "seo",
        categoryLabel: "SEO & Content",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=600&fit=crop",
        author: "Emily Rodriguez",
        authorAvatar: "https://i.pravatar.cc/100?img=23",
        date: "2025-10-19",
        readTime: "10 min read",
        trending: true,
        source: "Google Trends",
        views: 1450,
        content: `
            <h2>Google's E-E-A-T Framework</h2>
            <p>Experience, Expertise, Authoritativeness, and Trustworthiness are now more important than ever. Learn how to demonstrate these qualities in your content.</p>
            
            <img src="https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=1200&h=600&fit=crop" alt="SEO Strategy" />
            
            <h3>Core Web Vitals</h3>
            <p>Page speed, interactivity, and visual stability remain crucial ranking factors. Sites that score 90+ on Core Web Vitals see 24% higher rankings on average.</p>
        `
    },
    {
        id: 4,
        title: "Content Marketing ROI: Measuring What Matters",
        slug: "content-marketing-roi-metrics",
        excerpt: "Learn how to track and measure the true ROI of your content marketing efforts with data-driven insights and proven frameworks.",
        category: "marketing",
        categoryLabel: "Marketing Strategy",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        author: "David Kim",
        authorAvatar: "https://i.pravatar.cc/100?img=68",
        date: "2025-10-18",
        readTime: "7 min read",
        source: "Industry Insights",
        views: 820,
        content: `
            <h2>Key Performance Indicators</h2>
            <p>Moving beyond vanity metrics to understand what truly drives business results. Focus on conversion rates, customer lifetime value, and engagement depth.</p>
            
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop" alt="Marketing Analytics" />
        `
    },
    {
        id: 5,
        title: "Email Marketing: Strategies That Convert",
        slug: "email-marketing-conversion-strategies",
        excerpt: "Discover proven email marketing tactics that consistently deliver high open rates, engagement, and conversions in today's competitive landscape.",
        category: "marketing",
        categoryLabel: "Marketing Strategy",
        image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&h=600&fit=crop",
        author: "Lisa Anderson",
        authorAvatar: "https://i.pravatar.cc/100?img=44",
        date: "2025-10-17",
        readTime: "9 min read",
        source: "Industry Insights",
        views: 1100,
        content: `
            <h2>The Power of Personalization</h2>
            <p>Personalized email campaigns generate 6x higher transaction rates. Learn how to segment your audience and craft messages that resonate.</p>
            
            <img src="https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&h=600&fit=crop" alt="Email Marketing" />
        `
    }
];

// Initialize articles in localStorage if not exists
function initializeArticles() {
    if (!localStorage.getItem('blogArticles')) {
        localStorage.setItem('blogArticles', JSON.stringify(sampleArticles));
    }
    if (!localStorage.getItem('articleComments')) {
        localStorage.setItem('articleComments', JSON.stringify({}));
    }
}

// Get all articles
function getArticles() {
    const articles = localStorage.getItem('blogArticles');
    return articles ? JSON.parse(articles) : sampleArticles;
}

// Get single article by slug
function getArticleBySlug(slug) {
    const articles = getArticles();
    return articles.find(article => article.slug === slug);
}

// Get featured article
function getFeaturedArticle() {
    const articles = getArticles();
    return articles.find(article => article.featured) || articles[0];
}

// Add new article
function addArticle(article) {
    const articles = getArticles();
    article.id = articles.length + 1;
    article.date = new Date().toISOString().split('T')[0];
    article.views = 0;
    articles.unshift(article);
    localStorage.setItem('blogArticles', JSON.stringify(articles));
    return article;
}

// Get comments for an article
function getComments(articleId) {
    const allComments = localStorage.getItem('articleComments');
    const comments = allComments ? JSON.parse(allComments) : {};
    return comments[articleId] || [];
}

// Add comment to article
function addComment(articleId, comment) {
    const allComments = JSON.parse(localStorage.getItem('articleComments') || '{}');
    if (!allComments[articleId]) {
        allComments[articleId] = [];
    }
    
    comment.id = Date.now();
    comment.date = new Date().toISOString();
    comment.replies = [];
    
    allComments[articleId].unshift(comment);
    localStorage.setItem('articleComments', JSON.stringify(allComments));
    return comment;
}

// Add reply to comment
function addReply(articleId, commentId, reply) {
    const allComments = JSON.parse(localStorage.getItem('articleComments') || '{}');
    const articleComments = allComments[articleId] || [];
    
    const comment = articleComments.find(c => c.id === commentId);
    if (comment) {
        reply.id = Date.now();
        reply.date = new Date().toISOString();
        if (!comment.replies) comment.replies = [];
        comment.replies.push(reply);
        localStorage.setItem('articleComments', JSON.stringify(allComments));
        return reply;
    }
    return null;
}

// Increment article views
function incrementViews(articleId) {
    const articles = getArticles();
    const article = articles.find(a => a.id === articleId);
    if (article) {
        article.views = (article.views || 0) + 1;
        localStorage.setItem('blogArticles', JSON.stringify(articles));
    }
}

// Initialize on load
initializeArticles();

