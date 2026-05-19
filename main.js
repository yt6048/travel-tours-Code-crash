// js/main.js

// Destination Data (showing math skills - data structures)
// Updated Destination Data with WILD ANIMALS, DUBAI DUNES & OCEAN SUNSETS
const destinations = [
    {
        name: "African Safari",
        country: "Kenya, Africa",
        image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=600",
        price: 2199,
        category: "wildlife",
        highlight: "🦁 Lions, Elephants & Zebras"
    },
    {
        name: "Dubai Sand Dunes",
        country: "UAE, Dubai",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600",
        price: 1299,
        category: "adventure",
        highlight: "🏜️ Desert Safari & Camel Rides"
    },
    {
        name: "Maldives Sunset",
        country: "Maldives",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600",
        price: 1899,
        category: "beach",
        highlight: "🌅 Bioluminescent Waters"
    },
    {
        name: "Bengal Tiger Reserve",
        country: "India",
        image: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=600",
        price: 1599,
        category: "wildlife",
        highlight: "🐅 Royal Bengal Tigers"
    },
    {
        name: "Dubai City & Dunes",
        country: "Dubai, UAE",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
        price: 1699,
        category: "urban",
        highlight: "🏙️ Burj Khalifa + Desert Night"
    },
    {
        name: "Thai Ocean Sunset",
        country: "Thailand",
        image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600",
        price: 999,
        category: "beach",
        highlight: "🌊 Phi Phi Islands Sunset Cruise"
    },
    {
        name: "Polar Bear Expedition",
        country: "Norway",
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef3?w=600",
        price: 3499,
        category: "wildlife",
        highlight: "🐻‍❄️ Arctic Wildlife Safari"
    },
    {
        name: "Dubai Desert Sunset",
        country: "Dubai",
        image: "https://images.unsplash.com/photo-1547481008-a6d8e9a0056b?w=600",
        price: 849,
        category: "adventure",
        highlight: "🌅 Dune Bashing & Camel Trek"
    }
];

// Updated Tours Data with themed experiences
const tours = [
    {
        name: "Wildlife Photography Safari",
        duration: "12 days",
        countries: "Kenya, Tanzania",
        image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600",
        price: 3499,
        includes: "🐘 Safari jeep + Expert guide"
    },
    {
        name: "Dubai Luxury Adventure",
        duration: "7 days",
        countries: "Dubai & Abu Dhabi",
        image: "https://images.unsplash.com/photo-1586769852044-692d6e3703f6?w=600",
        price: 2499,
        includes: "🏜️ Desert camp + City tour"
    },
    {
        name: "Island Hopping Sunsets",
        duration: "10 days",
        countries: "Thailand, Maldives",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
        price: 2799,
        includes: "🌅 Private sunset cruises"
    }
];

/*const tours = [
    {
        name: "European Explorer",
        duration: "10 days",
        countries: "France, Switzerland, Italy",
        image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400",
        price: 2499
    },
    {
        name: "Tropical Paradise",
        duration: "7 days",
        countries: "Bali & Maldives",
        image: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=400",
        price: 1899
    }
];*/
// Add this to js/main.js for a rotating hero background

const heroImages = [
    "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=1600",  // Safari
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600",  // Dubai dunes
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600",  // Ocean sunset
    "https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=1600"   // Tiger
];

let heroIndex = 0;

function rotateHeroBackground() {
    const hero = document.querySelector('.hero');
    if(hero) {
        heroIndex = (heroIndex + 1) % heroImages.length;
        hero.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${heroImages[heroIndex]}')`;
        hero.style.transition = 'background-image 1s ease-in-out';
    }
}
// Add this to your existing JavaScript

let currentCategory = 'all';

// Load destinations with category badges
function loadDestinations() {
    const grid = document.getElementById('destinationGrid');
    if(!grid) return;
    
    // Filter destinations based on current category
    let filteredDestinations = destinations;
    if(currentCategory !== 'all') {
        filteredDestinations = destinations.filter(dest => dest.category === currentCategory);
    }
    
    grid.innerHTML = filteredDestinations.map(dest => `
        <div class="destination-card" data-category="${dest.category}">
            <div class="category-badge">${dest.category === 'wildlife' ? '🦁 Wildlife' : dest.category === 'adventure' ? '🏜️ Adventure' : '🌊 Beach'}</div>
            <img src="${dest.image}" alt="${dest.name}" loading="lazy">
            <h3>${dest.name}</h3>
            <p>${dest.country}</p>
            <div class="highlight">${dest.highlight}</div>
            <div class="price">From $${dest.price}</div>
        </div>
    `).join('');
}

// Create filter buttons dynamically
function addFilterButtons() {
    const destinationsSection = document.getElementById('destinations');
    const container = destinationsSection.querySelector('.container');
    const title = container.querySelector('.section-title');
    
    // Create filter buttons div
    const filterDiv = document.createElement('div');
    filterDiv.className = 'filter-buttons';
    filterDiv.innerHTML = `
        <button class="filter-btn active" data-category="all">🌍 All Destinations</button>
        <button class="filter-btn" data-category="wildlife">🦁 Wild Animals</button>
        <button class="filter-btn" data-category="adventure">🏜️ Dubai Dunes</button>
        <button class="filter-btn" data-category="beach">🌅 Ocean Sunsets</button>
    `;
    
    // Insert after section title
    title.insertAdjacentElement('afterend', filterDiv);
    
    // Add event listeners to filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update current category
            currentCategory = btn.dataset.category;
            
            // Reload destinations with animation
            const grid = document.getElementById('destinationGrid');
            grid.style.opacity = '0';
            setTimeout(() => {
                loadDestinations();
                grid.style.opacity = '1';
            }, 200);
        });
    });
}

// Update your loadTours function with better images
function loadTours() {
    const grid = document.getElementById('toursGrid');
    if(!grid) return;
    
    grid.innerHTML = tours.map(tour => `
        <div class="tour-card">
            <img src="${tour.image}" alt="${tour.name}">
            <h3>${tour.name}</h3>
            <p>${tour.duration} • ${tour.countries}</p>
            <div class="highlight">${tour.includes}</div>
            <div class="price">$${tour.price}</div>
            <button class="btn btn-primary" style="margin: 1rem; width: calc(100% - 2rem);" onclick="scrollToBooking()">Book Now →</button>
        </div>
    `).join('');
}

// Add CSS transition for smooth filtering
function addFilterStyles() {
    const style = document.createElement('style');
    style.textContent = `
        #destinationGrid {
            transition: opacity 0.3s ease;
        }
        .tour-card .btn {
            margin-top: 10px;
        }
    `;
    document.head.appendChild(style);
}

// Update your DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', () => {
    addFilterStyles();
    loadDestinations();
    loadTours();
    addFilterButtons();  // Add this line
    setupMobileMenu();
    setupForms();
    setupRealTimePrice();
    
    // Smooth scroll for category buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setTimeout(() => {
                document.getElementById('destinations').scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 300);
        });
    });
});
// Start rotation (change image every 5 seconds)
setInterval(rotateHeroBackground, 5000);
// Populate destinations
function loadDestinations() {
    const grid = document.getElementById('destinationGrid');
    if(!grid) return;
    
    grid.innerHTML = destinations.map(dest => `
        <div class="destination-card">
            <img src="${dest.image}" alt="${dest.name}">
            <h3>${dest.name}</h3>
            <p>${dest.country}</p>
            <div class="price">From $${dest.price}</div>
        </div>
    `).join('');
}

function loadTours() {
    const grid = document.getElementById('toursGrid');
    if(!grid) return;
    
    grid.innerHTML = tours.map(tour => `
        <div class="tour-card">
            <img src="${tour.image}" alt="${tour.name}">
            <h3>${tour.name}</h3>
            <p>${tour.duration} • ${tour.countries}</p>
            <div class="price">$${tour.price}</div>
        </div>
    `).join('');
}

// MATH FUNCTION: Price Calculator (shows your math skills!)
function calculatePrice() {
    const destination = document.getElementById('destination').value;
    const travelers = parseInt(document.getElementById('travelers').value);
    const duration = parseInt(document.getElementById('duration').value);
    const hotelMultiplier = parseFloat(document.getElementById('hotel').value);
    
    if(!destination) return;
    
    // Base prices per destination (object mapping)
    const basePrices = {
        paris: 899,
        bali: 649,
        swiss: 1199,
        maldives: 1499
    };
    
    const basePrice = basePrices[destination];
    
    // Math logic for pricing
    // 1. Volume discount (mathematical function)
    let travelerDiscount = 1;
    if(travelers >= 4) travelerDiscount = 0.9;      // 10% off for groups
    if(travelers >= 8) travelerDiscount = 0.85;     // 15% off for large groups
    
    // 2. Duration pricing (non-linear: longer stays = better per-day rate)
    let dailyRate = basePrice / 7;  // base on 7-day package
    let durationPrice = dailyRate * duration;
    
    // 3. Seasonality factor (just for demo - using sine wave pattern)
    const currentMonth = new Date().getMonth();
    const seasonalFactor = 1 + Math.sin(currentMonth * Math.PI / 6) * 0.15; // peaks in summer/winter
    
    // 4. Hotel multiplier
    let hotelPrice = durationPrice * (hotelMultiplier - 1);
    
    // Final calculation
    let subtotal = (durationPrice + hotelPrice) * travelerDiscount * seasonalFactor;
    let finalPrice = Math.round(subtotal * travelers);
    
    // Display breakdown (showing math transparency)
    const breakdown = `
        <p>Base package (${duration} days): $${Math.round(durationPrice)}</p>
        <p>Hotel upgrade: +$${Math.round(hotelPrice)}</p>
        <p>Group discount (${travelers} travelers): ${Math.round((1 - travelerDiscount) * 100)}% off</p>
        <p>Seasonal adjustment: ${Math.round((seasonalFactor - 1) * 100)}%</p>
        <hr>
        <p><strong>Per person:</strong> $${Math.round(finalPrice / travelers)}</p>
    `;
    
    document.getElementById('priceBreakdown').innerHTML = breakdown;
    document.getElementById('totalPrice').innerHTML = `$${finalPrice.toLocaleString()}`;
}

// Smooth scroll
function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Form submissions
function setupForms() {
    const bookingForm = document.getElementById('bookingForm');
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            calculatePrice();
        });
    }
    
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thanks for reaching out! We\'ll contact you within 24 hours.');
            contactForm.reset();
        });
    }
}

// Real-time price update on input change
function setupRealTimePrice() {
    const inputs = ['destination', 'travelers', 'duration', 'hotel'];
    inputs.forEach(id => {
        const element = document.getElementById(id);
        if(element) {
            element.addEventListener('change', calculatePrice);
            element.addEventListener('input', calculatePrice);
        }
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    loadDestinations();
    loadTours();
    setupMobileMenu();
    setupForms();
    setupRealTimePrice();
});