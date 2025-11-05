// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // ======== THEME TOGGLE (LIGHT/DARK MODE) ========
    
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Function to apply the saved theme on load
    const applySavedTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
        } else {
            // Default to light mode if no theme is saved or it's 'light'
            body.classList.remove('dark-mode');
        }
    };

    // Add click event listener to the toggle button
    themeToggle.addEventListener('click', () => {
        // Toggle the .dark-mode class on the body
        body.classList.toggle('dark-mode');

        // Save the user's preference to localStorage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // Apply the saved theme when the page loads
    applySavedTheme();


    // ======== ANIMATED TYPING EFFECT (using Typed.js) ========
    
    // Check if the typing effect span exists
    const typingElement = document.getElementById('typing-effect');
    
    if (typingElement) {
        const options = {
            strings: [
                'Web Developer', 
                'UI/UX Designer', 
                'Software Engineer', 
                'Problem Solver'
            ],
            typeSpeed: 70,   // Speed to type
            backSpeed: 35,   // Speed to backspace
            backDelay: 1500, // Delay before starting to backspace
            loop: true       // Loop the animation
        };

        // Initialize Typed.js
        const typed = new Typed('#typing-effect', options);
    }

});