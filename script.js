// script.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle for Responsiveness
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        menuBtn.querySelector('i').classList.toggle('fa-bars');
        menuBtn.querySelector('i').classList.toggle('fa-times'); // Use X icon when open
    });


// 2. Interactive Project Filtering Logic
const filterContainer = document.getElementById('filter-container');
const projectGrid = document.getElementById('projects-grid');
const projectCards = projectGrid.querySelectorAll('.project-card');

filterContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        const filterValue = e.target.getAttribute('data-filter');

        // Update active button state (This section is fine)
        filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active-filter');
        });
        e.target.classList.add('active-filter');

        // Filter the projects
        projectCards.forEach(card => {
            const tools = card.getAttribute('data-tools');

            if (filterValue === 'all' || tools.includes(filterValue)) {
                
                // 1. Instantly remove 'hidden' class. Card is now in grid flow.
                card.classList.remove('hidden'); 

                // 2. Wait a moment for the browser to register the class removal (important for smooth transitions)
                setTimeout(() => {
                    // 3. Start the smooth transition to full opacity and scale.
                    card.style.opacity = 1;
                    card.style.transform = 'scale(1)';
                }, 10);
                
            } else {
                
                // 1. Start the smooth transition to hide the card.
                card.style.opacity = 0;
                card.style.transform = 'scale(0.9)';

                // 2. Wait for the 0.3s transition to finish.
                setTimeout(() => {
                    // 3. THEN add the 'hidden' class to remove it from the grid flow, 
                    // preventing the "scattered" layout jump.
                    card.classList.add('hidden');
                }, 300); // 300ms matches the 0.3s transition time
            }
        });
    }
});
    // 3. Navigation Highlight (Section Tracking)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        // Determine the current section based on scroll position
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Subtract a buffer (e.g., 90px for header height)
            if (window.scrollY >= sectionTop - 90) { 
                current = section.getAttribute('id');
            }
        });

        // Apply 'active' class to the correct nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.href.includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuBtn.querySelector('i').classList.add('fa-bars');
            menuBtn.querySelector('i').classList.remove('fa-times');
        });
    });
});