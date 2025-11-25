// ===================================
// BLOG PAGE JAVASCRIPT
// ===================================

// Category Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const blogCards = document.querySelectorAll('.blog-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        blogCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // Show success notification
        showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
        newsletterForm.reset();
    });
}

// Search Form
const searchForm = document.querySelector('.search-form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchTerm = searchForm.querySelector('.search-input').value;
        
        // In a real application, this would perform an actual search
        console.log('Searching for:', searchTerm);
        showNotification(`Searching for "${searchTerm}"...`, 'info');
    });
}

// Pagination
const paginationBtns = document.querySelectorAll('.pagination-btn:not(:disabled)');
paginationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        paginationBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        if (!btn.querySelector('i')) {
            btn.classList.add('active');
        }
        
        // Scroll to top of blog section
        document.querySelector('.blog-section').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
});