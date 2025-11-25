// ===================================
// PORTFOLIO PAGE JAVASCRIPT
// ===================================

// Portfolio Filter Functionality
const portfolioFilterBtns = document.querySelectorAll('.portfolio-filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        portfolioFilterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            const categories = item.getAttribute('data-category').split(' ');
            
            if (filterValue === 'all' || categories.includes(filterValue)) {
                item.classList.remove('hidden');
                item.style.display = 'block';
            } else {
                item.classList.add('hidden');
                setTimeout(() => {
                    item.style.display = 'none';
                }, 400);
            }
        });
    });
});

// Portfolio Modal Data
const portfolioData = {
    1: {
        title: "TechVision Analytics Dashboard",
        category: "Web Development",
        client: "TechVision Inc.",
        duration: "6 Months",
        year: "2024",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
        tags: ["React", "Node.js", "MongoDB", "D3.js", "AWS"],
        description: "A comprehensive analytics dashboard that provides real-time insights into business metrics, user behavior, and performance indicators. Built with cutting-edge technologies to handle millions of data points seamlessly.",
        features: [
            "Real-time data visualization",
            "Custom reporting engine",
            "Multi-user collaboration",
            "Advanced filtering system",
            "Automated alerts",
            "Mobile responsive design"
        ],
        results: [
            { value: "300%", label: "Efficiency Increase" },
            { value: "2M+", label: "Data Points Processed" },
            { value: "50+", label: "Active Users" }
        ]
    },
    2: {
        title: "FinanceFlow Mobile App",
        category: "Mobile Development",
        client: "FinanceFlow",
        duration: "8 Months",
        year: "2024",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200",
        tags: ["React Native", "Firebase", "Redux", "Stripe", "Push Notifications"],
        description: "A revolutionary mobile banking application that simplifies personal finance management with intuitive design and powerful features. Available on both iOS and Android platforms.",
        features: [
            "Secure authentication",
            "Real-time transactions",
            "Budget tracking",
            "Investment portfolio",
            "Bill reminders",
            "Expense categorization"
        ],
        results: [
            { value: "100K+", label: "Downloads" },
            { value: "4.8★", label: "App Store Rating" },
            { value: "95%", label: "User Retention" }
        ]
    },
    3: {
        title: "ShopSphere E-Commerce Platform",
        category: "E-Commerce",
        client: "ShopSphere",
        duration: "10 Months",
        year: "2023",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=1200",
        tags: ["Next.js", "Shopify", "PostgreSQL", "Stripe", "Vercel"],
        description: "A scalable e-commerce platform featuring advanced product management, seamless checkout experience, and comprehensive analytics. Built to handle high traffic and complex inventory systems.",
        features: [
            "Multi-vendor support",
            "Advanced search & filters",
            "Inventory management",
            "Payment gateway integration",
            "Order tracking system",
            "Customer review system"
        ],
        results: [
            { value: "250%", label: "Conversion Rate" },
            { value: "$2M+", label: "Monthly Revenue" },
            { value: "10K+", label: "Daily Visitors" }
        ]
    },
    4: {
        title: "BrandCraft Identity System",
        category: "Branding & Design",
        client: "BrandCraft",
        duration: "4 Months",
        year: "2024",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200",
        tags: ["Brand Strategy", "Logo Design", "UI/UX", "Style Guide", "Marketing"],
        description: "Complete brand identity system including logo design, color palette, typography, and comprehensive brand guidelines. Created to establish a strong, memorable brand presence.",
        features: [
            "Logo design & variations",
            "Color system",
            "Typography guidelines",
            "Brand messaging",
            "Marketing collateral",
            "Digital asset library"
        ],
        results: [
            { value: "400%", label: "Brand Recognition" },
            { value: "85%", label: "Customer Recall" },
            { value: "15+", label: "Marketing Assets" }
        ]
    },
    5: {
        title: "EduLearn Learning Platform",
        category: "EdTech",
        client: "EduLearn",
        duration: "9 Months",
        year: "2023",
        image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200",
        tags: ["Vue.js", "Laravel", "WebRTC", "MySQL", "AWS"],
        description: "An innovative online learning platform featuring live classes, interactive content, progress tracking, and certification management. Designed to scale for thousands of concurrent users.",
        features: [
            "Live video streaming",
            "Interactive quizzes",
            "Progress tracking",
            "Certificate generation",
            "Discussion forums",
            "Mobile learning app"
        ],
        results: [
            { value: "50K+", label: "Students Enrolled" },
            { value: "500+", label: "Courses Available" },
            { value: "98%", label: "Satisfaction Rate" }
        ]
    },
    6: {
        title: "HealthTrack Fitness App",
        category: "Health & Fitness",
        client: "HealthTrack",
        duration: "7 Months",
        year: "2024",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200",
        tags: ["Flutter", "Firebase", "HealthKit", "Google Fit", "AI"],
        description: "Comprehensive fitness tracking application with AI-powered workout recommendations, nutrition planning, and social features to keep users motivated and engaged.",
        features: [
            "Workout tracking",
            "Nutrition calculator",
            "AI recommendations",
            "Social challenges",
            "Progress analytics",
            "Wearable integration"
        ],
        results: [
            { value: "75K+", label: "Active Users" },
            { value: "4.7★", label: "Rating" },
            { value: "60%", label: "Daily Engagement" }
        ]
    },
    7: {
        title: "DataViz Analytics Suite",
        category: "Data Analytics",
        client: "DataViz",
        duration: "5 Months",
        year: "2024",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
        tags: ["Python", "React", "D3.js", "TensorFlow", "Docker"],
        description: "Advanced data visualization and analytics platform with AI-powered insights, custom dashboard creation, and real-time collaboration features.",
        features: [
            "Custom dashboards",
            "AI-powered insights",
            "Real-time collaboration",
            "Data export tools",
            "Predictive analytics",
            "API integrations"
        ],
        results: [
            { value: "5M+", label: "Data Points Analyzed" },
            { value: "200+", label: "Enterprise Clients" },
            { value: "99.9%", label: "Uptime" }
        ]
    },
    8: {
        title: "Luxe Fashion Brand Identity",
        category: "Fashion Branding",
        client: "Luxe Fashion",
        duration: "6 Months",
        year: "2023",
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200",
        tags: ["Branding", "Photography", "Web Design", "Social Media", "Print"],
        description: "Complete brand transformation including visual identity, photography direction, e-commerce website, and comprehensive marketing strategy for luxury fashion brand.",
        features: [
            "Brand identity design",
            "Editorial photography",
            "E-commerce website",
            "Social media strategy",
            "Print campaigns",
            "Packaging design"
        ],
        results: [
            { value: "180%", label: "Sales Growth" },
            { value: "500K+", label: "Social Followers" },
            { value: "350%", label: "Web Traffic" }
        ]
    },
    9: {
        title: "FoodHub Delivery Platform",
        category: "Food Tech",
        client: "FoodHub",
        duration: "11 Months",
        year: "2023",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200",
        tags: ["React Native", "Node.js", "PostgreSQL", "Google Maps", "Stripe"],
        description: "Full-featured food delivery platform with real-time order tracking, restaurant management system, and delivery fleet coordination. Built for scale and reliability.",
        features: [
            "Real-time tracking",
            "Restaurant dashboard",
            "Driver app",
            "Payment processing",
            "Review system",
            "Analytics dashboard"
        ],
        results: [
            { value: "1000+", label: "Partner Restaurants" },
            { value: "50K+", label: "Daily Orders" },
            { value: "4.6★", label: "Average Rating" }
        ]
    }
};

// Open Portfolio Modal
function openPortfolioModal(id) {
    const modal = document.getElementById('portfolioModal');
    const modalBody = document.getElementById('modalBody');
    const data = portfolioData[id];
    
    if (!data) return;
    
    // Generate modal content
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${data.title}</h2>
            <div class="modal-meta">
                <div class="modal-meta-item">
                    <i class="fas fa-folder"></i>
                    <span>${data.category}</span>
                </div>
                <div class="modal-meta-item">
                    <i class="fas fa-user"></i>
                    <span>${data.client}</span>
                </div>
                <div class="modal-meta-item">
                    <i class="fas fa-calendar"></i>
                    <span>${data.duration}</span>
                </div>
                <div class="modal-meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${data.year}</span>
                </div>
            </div>
            <div class="modal-tags">
                ${data.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('')}
            </div>
        </div>
        
        <img src="${data.image}" alt="${data.title}" class="modal-image">
        
        <p class="modal-description">${data.description}</p>
        
        <div class="modal-features">
            <h3>Key Features</h3>
            <div class="modal-features-grid">
                ${data.features.map(feature => `
                    <div class="modal-feature-item">
                        <i class="fas fa-check-circle"></i>
                        <span>${feature}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="modal-results">
            <h3>Results & Impact</h3>
            <div class="results-grid">
                ${data.results.map(result => `
                    <div class="result-card">
                        <h4>${result.value}</h4>
                        <p>${result.label}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="modal-actions">
            <a href="#" class="btn btn-primary btn-lg">
                <i class="fas fa-external-link-alt"></i>
                View Live Project
            </a>
            <a href="contact.html" class="btn btn-outline btn-lg">
                <i class="fas fa-comment"></i>
                Start Similar Project
            </a>
        </div>
    `;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Portfolio Modal
function closePortfolioModal() {
    const modal = document.getElementById('portfolioModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePortfolioModal();
    }
});

// Load More Button
const loadMoreBtn = document.querySelector('.load-more-btn');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        // In a real application, this would load more portfolio items
        showNotification('Loading more projects...', 'info');
        
        // Simulate loading
        setTimeout(() => {
            showNotification('All projects loaded!', 'success');
        }, 1500);
    });
}