document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const revealTop = reveal.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Elite 4.0: Dynamic Mouse Glow Tracking
    const cards = document.querySelectorAll('.glass-card');
    document.addEventListener('mousemove', (e) => {
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Elite 4.0: Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact Form Submission & Confirmation
    const contactForm = document.getElementById('contact-form');
    const confirmationPopup = document.getElementById('confirmation-popup');
    const closePopupBtn = document.getElementById('close-popup');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const action = contactForm.getAttribute('action');

            // Show loading state on button (optional but better UX)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            try {
                // Using mode: 'no-cors' for Google Form submission
                await fetch(action, {
                    method: 'POST',
                    body: formData,
                    mode: 'no-cors'
                });

                // Clear form fields
                contactForm.reset();

                // Show confirmation popup
                confirmationPopup.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll

            } catch (error) {
                console.error('Submission error:', error);
                alert('There was an error sending your message. Please try again later.');
            } finally {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    if (closePopupBtn && confirmationPopup) {
        closePopupBtn.addEventListener('click', () => {
            confirmationPopup.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scroll
        });

        // Close on clicking overlay
        confirmationPopup.addEventListener('click', (e) => {
            if (e.target === confirmationPopup) {
                confirmationPopup.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Resume Popup Logic
    const viewResumeBtn = document.getElementById('view-resume');
    const resumePopup = document.getElementById('resume-popup');
    const closeResumeBtn = document.getElementById('close-resume');

    if (viewResumeBtn && resumePopup) {
        viewResumeBtn.addEventListener('click', () => {
            resumePopup.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (closeResumeBtn) {
            closeResumeBtn.addEventListener('click', () => {
                resumePopup.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        resumePopup.addEventListener('click', (e) => {
            if (e.target === resumePopup) {
                resumePopup.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }
});
