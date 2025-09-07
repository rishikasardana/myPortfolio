var typed = new Typed(".text",{
    strings:["Rishika Sardana"],
    typeSpeed:50,
    backSpeed:50,
    backDelay:1000,
    loop:true
});

var typed2 = new Typed(".text2", {
    strings: ["About Me"],
    typeSpeed: 50,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
});

var typed3 = new Typed(".text3", {
    strings: ["Skills"],
    typeSpeed: 50,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
});

var typed4 = new Typed(".text4", {
    strings: ["Where I've Worked"],
    typeSpeed: 50,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
});



// Add this new section below your existing code in main.js
const tabButtons = document.querySelectorAll('.tab-button');
const jobPanels = document.querySelectorAll('.job-panel');
const jobTabsContainer = document.querySelector('.job-tabs');

// Function to update the lines' position and height
const updateLines = (button) => {
    if (button) {
        const topPosition = button.offsetTop;
        const height = button.offsetHeight;
        jobTabsContainer.style.setProperty('--bar-position', topPosition + 'px');
        jobTabsContainer.style.setProperty('--bar-height', height + 'px');
    }

    // KEY FIX: Calculate and set the gray line's height
    if (tabButtons.length > 0) {
        const firstButton = tabButtons[0];
        const lastButton = tabButtons[tabButtons.length - 1];
        const totalHeight = (lastButton.offsetTop - firstButton.offsetTop) + lastButton.offsetHeight;
        jobTabsContainer.style.setProperty('--gray-line-height', totalHeight + 'px');
    }
};


// Set initial position and height on page load
const initialActiveButton = document.querySelector('.tab-button.active');
updateLines(initialActiveButton);

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        jobPanels.forEach(panel => panel.classList.remove('active'));

        const jobName = button.getAttribute('data-job');
        document.getElementById(jobName).classList.add('active');
        button.classList.add('active');

        // Call the function to update the line positions
        updateLines(button);
    });
});

// This is the updated script to handle smooth scrolling and external links
const header = document.querySelector('.header');

document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // We only want to prevent the default action for internal links
        // We check if the href starts with '#' and doesn't contain a target attribute
        if (this.getAttribute('href').startsWith('#') && !this.hasAttribute('target')) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const rect = targetElement.getBoundingClientRect();
                let offsetPosition = rect.top + window.scrollY;

                if (header) {
                    offsetPosition -= header.offsetHeight;
                }

                if (targetId === 'about') {
                    offsetPosition -= 40;
                }

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});