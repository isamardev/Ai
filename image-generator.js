// AI Image Generation & Fallback System

class AIImageGenerator {
    constructor() {
        this.imageAPIs = this.initializeAPIs();
        this.fallbackColors = [
            ['#667eea', '#764ba2'], // Purple
            ['#f093fb', '#f5576c'], // Pink
            ['#4facfe', '#00f2fe'], // Blue
            ['#43e97b', '#38f9d7'], // Green
            ['#fa709a', '#fee140'], // Orange
            ['#30cfd0', '#330867'], // Teal
            ['#a8edea', '#fed6e3'], // Pastel
            ['#ff9a9e', '#fecfef']  // Rose
        ];
    }

    // Initialize image API sources
    initializeAPIs() {
        return {
            // Unsplash (free stock photos)
            unsplash: 'https://source.unsplash.com/1200x600/?',
            
            // Picsum (random images)
            picsum: 'https://picsum.photos/1200/600?random=',
            
            // Placeholder services
            placeholder: 'https://via.placeholder.com/1200x600/',
            
            // DiceBear (avatar generation)
            dicebear: 'https://api.dicebear.com/7.x/shapes/svg?seed=',
            
            // Boring Avatars (geometric patterns)
            boringAvatars: 'https://source.boringavatars.com/beam/1200/',
            
            // UI Avatars
            uiAvatars: 'https://ui-avatars.com/api/?size=1200&background=random&name='
        };
    }

    // Main method: Get or generate image for topic
    async getImageForTopic(topic, category) {
        console.log(`🎨 Finding/generating image for: ${topic}`);
        
        try {
            // Try multiple sources in order
            const image = await this.tryMultipleSources(topic, category);
            return image;
        } catch (error) {
            console.warn('All image sources failed, generating placeholder:', error);
            return this.generatePlaceholder(topic, category);
        }
    }

    // Try multiple image sources
    async tryMultipleSources(topic, category) {
        const keywords = this.extractKeywords(topic, category);
        
        // Method 1: Unsplash with keywords
        try {
            const unsplashUrl = `${this.imageAPIs.unsplash}${keywords.join(',')}`;
            if (await this.checkImageExists(unsplashUrl)) {
                return unsplashUrl;
            }
        } catch (e) {
            console.log('Unsplash failed, trying next...');
        }

        // Method 2: Picsum random
        try {
            const picsumUrl = `${this.imageAPIs.picsum}${Date.now()}`;
            return picsumUrl;
        } catch (e) {
            console.log('Picsum failed, trying next...');
        }

        // Method 3: Generate SVG placeholder
        return this.generateSVGImage(topic, category);
    }

    // Extract relevant keywords from topic
    extractKeywords(topic, category) {
        const categoryKeywords = {
            'ai': ['artificial intelligence', 'technology', 'digital', 'innovation'],
            'twitter': ['social media', 'marketing', 'communication', 'network'],
            'trending': ['business', 'strategy', 'growth', 'success'],
            'marketing': ['marketing', 'advertising', 'business', 'brand'],
            'seo': ['search', 'web', 'digital', 'optimization']
        };

        const baseKeywords = categoryKeywords[category] || ['business', 'technology'];
        
        // Clean topic and extract main words
        const topicWords = topic.toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .split(' ')
            .filter(word => word.length > 3)
            .slice(0, 3);

        return [...baseKeywords, ...topicWords].slice(0, 5);
    }

    // Generate SVG image with gradient and text
    generateSVGImage(topic, category) {
        const colors = this.getColorsForCategory(category);
        const shortTitle = this.shortenTitle(topic);
        
        // Create SVG as data URL
        const svg = `
            <svg width="1200" height="600" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="grad${Date.now()}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
                        <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
                    </linearGradient>
                </defs>
                <rect width="1200" height="600" fill="url(#grad${Date.now()})" />
                
                <!-- Pattern overlay -->
                <circle cx="200" cy="150" r="100" fill="rgba(255,255,255,0.1)" />
                <circle cx="1000" cy="450" r="150" fill="rgba(255,255,255,0.1)" />
                <circle cx="600" cy="300" r="80" fill="rgba(0,0,0,0.1)" />
                
                <!-- Text -->
                <text x="600" y="280" font-family="Arial, sans-serif" font-size="48" font-weight="bold" 
                      fill="white" text-anchor="middle" opacity="0.9">
                    ${this.escapeXml(shortTitle)}
                </text>
                <text x="600" y="340" font-family="Arial, sans-serif" font-size="24" 
                      fill="white" text-anchor="middle" opacity="0.7">
                    Wizards of Marketing
                </text>
            </svg>
        `;
        
        // Convert SVG to data URL
        const dataUrl = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
        
        console.log('✅ Generated custom SVG image');
        return dataUrl;
    }

    // Generate abstract pattern image
    generateAbstractPattern(topic, category) {
        const colors = this.getColorsForCategory(category);
        const seed = this.hashString(topic);
        
        const svg = `
            <svg width="1200" height="600" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="bg${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
                        <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
                    </linearGradient>
                </defs>
                <rect width="1200" height="600" fill="url(#bg${seed})" />
                
                ${this.generateRandomShapes(seed, 10)}
                
                <text x="600" y="320" font-family="Arial, sans-serif" font-size="64" font-weight="bold" 
                      fill="white" text-anchor="middle" opacity="0.2" transform="rotate(-15 600 320)">
                    ${this.getIconForCategory(category)}
                </text>
            </svg>
        `;
        
        return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
    }

    // Generate random shapes for pattern
    generateRandomShapes(seed, count) {
        let shapes = '';
        const random = this.seededRandom(seed);
        
        for (let i = 0; i < count; i++) {
            const x = random() * 1200;
            const y = random() * 600;
            const r = random() * 100 + 50;
            const opacity = random() * 0.3 + 0.1;
            
            if (random() > 0.5) {
                shapes += `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,${opacity})" />`;
            } else {
                shapes += `<rect x="${x}" y="${y}" width="${r * 2}" height="${r * 2}" 
                          fill="rgba(0,0,0,${opacity})" transform="rotate(${random() * 45} ${x} ${y})" />`;
            }
        }
        
        return shapes;
    }

    // Get colors based on category
    getColorsForCategory(category) {
        const categoryColors = {
            'ai': ['#667eea', '#764ba2'],
            'twitter': ['#1DA1F2', '#14171A'],
            'trending': ['#FF6B6B', '#FFA07A'],
            'marketing': ['#4facfe', '#00f2fe'],
            'seo': ['#43e97b', '#38f9d7']
        };
        
        return categoryColors[category] || this.fallbackColors[Math.floor(Math.random() * this.fallbackColors.length)];
    }

    // Get emoji/icon for category
    getIconForCategory(category) {
        const icons = {
            'ai': '🤖',
            'twitter': '𝕏',
            'trending': '🔥',
            'marketing': '📊',
            'seo': '🔍'
        };
        return icons[category] || '💼';
    }

    // Shorten title for display
    shortenTitle(title) {
        if (title.length <= 40) return title;
        return title.substring(0, 37) + '...';
    }

    // Escape XML special characters
    escapeXml(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    // Hash string to number (for seeding)
    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    // Seeded random number generator
    seededRandom(seed) {
        let state = seed;
        return function() {
            state = (state * 9301 + 49297) % 233280;
            return state / 233280;
        };
    }

    // Check if image URL exists
    async checkImageExists(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
            
            // Timeout after 3 seconds
            setTimeout(() => resolve(false), 3000);
        });
    }

    // Get fallback image from category
    getFallbackImageByCategory(category) {
        const fallbacks = {
            'ai': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop',
            'twitter': 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=600&fit=crop',
            'trending': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
            'marketing': 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=600&fit=crop',
            'seo': 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=1200&h=600&fit=crop'
        };
        
        return fallbacks[category] || fallbacks['marketing'];
    }

    // Generate final placeholder if all fails
    generatePlaceholder(topic, category) {
        console.log('🎨 Generating custom placeholder image');
        return this.generateSVGImage(topic, category);
    }

    // Get secondary image (for article body)
    async getSecondaryImage(topic, category) {
        const keywords = this.extractKeywords(topic + ' analysis data', category);
        
        try {
            return `${this.imageAPIs.unsplash}${keywords.join(',')}&${Date.now()}`;
        } catch (error) {
            return this.generateAbstractPattern(topic + '_secondary', category);
        }
    }

    // Batch generate images for multiple articles
    async batchGenerateImages(articles) {
        console.log(`🎨 Generating images for ${articles.length} articles...`);
        
        const imagePromises = articles.map(async (article) => {
            article.image = await this.getImageForTopic(article.title, article.category);
            return article;
        });
        
        return await Promise.all(imagePromises);
    }
}

// Initialize global instance
const aiImageGenerator = new AIImageGenerator();

// Export for use in other files
if (typeof window !== 'undefined') {
    window.AIImageGenerator = AIImageGenerator;
    window.aiImageGenerator = aiImageGenerator;
}

