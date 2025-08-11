// Sweet shop data
const sweetsData = [
    {
        id: 1,
        name: "Gulab Jamun",
        description: "Soft, spongy milk-solid balls soaked in rose-flavored sugar syrup",
        price: "$8.99",
        rating: 4.8,
        reviews: 156,
        category: "traditional",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 2,
        name: "Rasgulla",
        description: "Spongy cottage cheese balls in light sugar syrup",
        price: "$7.99",
        rating: 4.6,
        reviews: 142,
        category: "traditional",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 3,
        name: "Jalebi",
        description: "Crispy, spiral-shaped sweet made from deep-fried maida flour",
        price: "$6.99",
        rating: 4.7,
        reviews: 98,
        category: "traditional",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 4,
        name: "Chocolate Truffle",
        description: "Rich chocolate ganache coated in cocoa powder",
        price: "$12.99",
        rating: 4.9,
        reviews: 203,
        category: "chocolate",
        image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 5,
        name: "Tiramisu",
        description: "Italian dessert with coffee-flavored mascarpone cream",
        price: "$15.99",
        rating: 4.8,
        reviews: 178,
        category: "modern",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 6,
        name: "Red Velvet Cake",
        description: "Moist red cake with cream cheese frosting",
        price: "$18.99",
        rating: 4.7,
        reviews: 165,
        category: "modern",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 7,
        name: "Chocolate Brownie",
        description: "Fudgy chocolate brownie with walnuts",
        price: "$9.99",
        rating: 4.6,
        reviews: 134,
        category: "chocolate",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 8,
        name: "Cheesecake",
        description: "Creamy New York style cheesecake with berry compote",
        price: "$16.99",
        rating: 4.8,
        reviews: 189,
        category: "modern",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 9,
        name: "Ladoo",
        description: "Sweet balls made from gram flour and sugar",
        price: "$5.99",
        rating: 4.5,
        reviews: 87,
        category: "traditional",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 10,
        name: "Chocolate Mousse",
        description: "Light and airy chocolate mousse with whipped cream",
        price: "$11.99",
        rating: 4.7,
        reviews: 112,
        category: "chocolate",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 11,
        name: "Baklava",
        description: "Layered pastry with nuts and honey syrup",
        price: "$13.99",
        rating: 4.6,
        reviews: 95,
        category: "traditional",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 12,
        name: "Chocolate Chip Cookies",
        description: "Classic cookies with chocolate chips",
        price: "$8.99",
        rating: 4.4,
        reviews: 156,
        category: "modern",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    }
];

// Global variables
let currentFilter = 'all';
let currentSweetId = null;
let selectedRating = 0;

// DOM elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const sweetsGrid = document.getElementById('sweetsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('ratingModal');
const closeModal = document.querySelector('.close');
const ratingStars = document.querySelectorAll('.rating-stars i');
const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const submitRatingBtn = document.getElementById('submitRating');
const contactForm = document.getElementById('contactForm');

// Navigation functionality
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (hasHalfStar && i === fullStars + 1) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    return starsHTML;
}

// Create sweet card HTML
function createSweetCard(sweet) {
    return `
        <div class="sweet-card" data-category="${sweet.category}">
            <img src="${sweet.image}" alt="${sweet.name}" class="sweet-image">
            <div class="sweet-info">
                <h3 class="sweet-name">${sweet.name}</h3>
                <p class="sweet-description">${sweet.description}</p>
                <div class="sweet-meta">
                    <span class="sweet-price">${sweet.price}</span>
                    <div class="sweet-rating">
                        <div class="stars">${generateStars(sweet.rating)}</div>
                        <span class="rating-text">${sweet.rating} (${sweet.reviews})</span>
                    </div>
                </div>
                <div class="sweet-actions">
                    <button class="action-btn rate-btn" onclick="openRatingModal(${sweet.id})">Rate</button>
                    <button class="action-btn order-btn" onclick="orderSweet('${sweet.name}')">Order Now</button>
                </div>
            </div>
        </div>
    `;
}

// Display sweets
function displaySweets(filter = 'all') {
    const filteredSweets = filter === 'all' 
        ? sweetsData 
        : sweetsData.filter(sweet => sweet.category === filter);
    
    sweetsGrid.innerHTML = filteredSweets.map(sweet => createSweetCard(sweet)).join('');
}

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        currentFilter = filter;
        displaySweets(filter);
    });
});


function openRatingModal(sweetId) {
    currentSweetId = sweetId;
    selectedRating = 0;
    modal.style.display = 'block';
    
    
    ratingStars.forEach(star => star.classList.remove('active'));
    
    
    document.querySelector('.modal-content textarea').value = '';
    photoInput.value = '';
    photoPreview.innerHTML = '';
}


closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});


window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});


ratingStars.forEach(star => {
    star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        selectedRating = rating;
        
        
        ratingStars.forEach((s, index) => {
            if (index < rating) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
    });
    
    
    star.addEventListener('mouseenter', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        ratingStars.forEach((s, index) => {
            if (index < rating) {
                s.style.color = '#ffd700';
            }
        });
    });
    
    star.addEventListener('mouseleave', () => {
        ratingStars.forEach(s => {
            s.style.color = '';
        });
    });
});

// Photo upload functionality
photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            photoPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    }
});

// Submit rating
submitRatingBtn.addEventListener('click', () => {
    if (selectedRating === 0) {
        alert('Please select a rating!');
        return;
    }
    
    const review = document.querySelector('.modal-content textarea').value;
    const sweet = sweetsData.find(s => s.id === currentSweetId);
    
    if (sweet) {
        // Update the sweet's rating (in a real app, this would go to a backend)
        const newReviews = sweet.reviews + 1;
        const newRating = ((sweet.rating * sweet.reviews) + selectedRating) / newReviews;
        
        sweet.rating = Math.round(newRating * 10) / 10;
        sweet.reviews = newReviews;
        
        // Refresh the display
        displaySweets(currentFilter);
        
        // Show success message
        alert(`Thank you for rating ${sweet.name}! Your rating has been submitted.`);
        
        // Close modal
        modal.style.display = 'none';
    }
});

// Order functionality
function orderSweet(sweetName) {
    alert(`Order placed for ${sweetName}! We'll contact you soon for delivery details.`);
}

// Contact form functionality
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // In a real app, this would be sent to a backend
    console.log('Contact form submitted:', { name, email, phone, message });
    
    alert('Thank you for your message! We\'ll get back to you soon.');
    contactForm.reset();
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.sweet-card, .stat, .contact-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    // Set initial opacity for animated elements
    document.querySelectorAll('.sweet-card, .stat, .contact-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Display initial sweets
    displaySweets();
    
    // Add scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    
    // Trigger initial animation check
    animateOnScroll();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    });
    
    // Add hover effects to sweet cards
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('.sweet-card')) {
            const card = e.target.closest('.sweet-card');
            card.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('.sweet-card')) {
            const card = e.target.closest('.sweet-card');
            card.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// Initialize page
document.body.style.opacity = '0'; 