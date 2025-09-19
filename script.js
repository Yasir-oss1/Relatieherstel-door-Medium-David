// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Form validation and submission
document.getElementById('consultForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simple validation
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        // Here you would normally send the form data to a server
        alert('Bedankt voor je bericht! Ik neem zo snel mogelijk contact met je op.');
        document.getElementById('consultForm').reset();
    } else {
        alert('Vul alle velden in alstublieft.');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a, .footer-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.section-title, .service-card, .about-text, .about-image, .testimonial-card, .contact-form');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translate(0)';
            
            // Add delay for service cards
            if (element.classList.contains('service-card')) {
                const index = Array.from(elements).index极(element);
                element.style.transition = `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
            }
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
// Initial call in case elements are already in view
window.addEventListener('load', animateOnScroll);