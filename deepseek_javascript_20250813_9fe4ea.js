document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Welcome message with name from localStorage
    const welcomeMessage = document.getElementById('welcome-message');
    if (welcomeMessage) {
        const userName = localStorage.getItem('userName') || 'Guest';
        welcomeMessage.textContent = `Hi ${userName}, Welcome to Our Company`;
    }

    // Form validation and submission
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset error messages
            document.querySelectorAll('.error-message').forEach(el => {
                el.textContent = '';
            });
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
            // Name validation
            if (!name) {
                document.getElementById('name-error').textContent = 'Name is required';
                isValid = false;
            }
            
            // Email validation
            if (!email) {
                document.getElementById('email-error').textContent = 'Email is required';
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('email-error').textContent = 'Please enter a valid email address';
                isValid = false;
            }
            
            // Phone validation (optional but must be valid if provided)
            if (phone && !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(phone)) {
                document.getElementById('phone-error').textContent = 'Please enter a valid phone number';
                isValid = false;
            }
            
            // Message validation
            if (!message) {
                document.getElementById('message-error').textContent = 'Message is required';
                isValid = false;
            } else if (message.length < 10) {
                document.getElementById('message-error').textContent = 'Message should be at least 10 characters';
                isValid = false;
            }
            
            if (isValid) {
                // Store name in localStorage for welcome message
                localStorage.setItem('userName', name);
                
                // Display submitted data
                const formResult = document.getElementById('formResult');
                formResult.innerHTML = `
                    <h3>Thank you for your message, ${name}!</h3>
                    <p><strong>Email:</strong> ${email}</p>
                    ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
                    <p><strong>Your Message:</strong> ${message}</p>
                    <p>We'll get back to you soon.</p>
                `;
                formResult.style.display = 'block';
                
                // Reset form
                messageForm.reset();
                
                // Update welcome message if on home page
                if (welcomeMessage) {
                    welcomeMessage.textContent = `Hi ${name}, Welcome to Our Company`;
                }
                
                // Scroll to form result
                formResult.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});