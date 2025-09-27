// Global variables
let selectedOptions = [];
let noButtonClickCount = 0;

// Page navigation functions
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Start the confession
function startConfession() {
    showPage('questions-page');
}

// Handle option selection in questions
function selectOption(button) {
    // Remove selected class from siblings
    const siblings = button.parentElement.querySelectorAll('.option-btn');
    siblings.forEach(sibling => sibling.classList.remove('selected'));
    
    // Add selected class to clicked button
    button.classList.add('selected');
    
    // Check if all questions have been answered
    checkAllQuestionsAnswered();
}

// Check if all questions are answered
function checkAllQuestionsAnswered() {
    const questionItems = document.querySelectorAll('.question-item');
    let allAnswered = true;
    
    questionItems.forEach(item => {
        const selectedOption = item.querySelector('.option-btn.selected');
        if (!selectedOption) {
            allAnswered = false;
        }
    });
    
    // Enable continue button if all questions answered
    const continueBtn = document.querySelector('.continue-btn');
    if (continueBtn) {
        continueBtn.disabled = !allAnswered;
    }
}

// Show love question page
function showLoveQuestion() {
    showPage('love-question-page');
}

// Handle Yes button click
function showLoveMessage() {
    showPage('love-message-page');
}

// Handle No button click - make it move around
function moveNoButton() {
    const noBtn = document.getElementById('no-btn');
    const noPicture = document.getElementById('no-picture');
    noButtonClickCount++;
    
    // Get random position for the button
    const positions = [
        { x: -100, y: -50, side: 'top-left' },   // Top left
        { x: 100, y: -50, side: 'top-right' },    // Top right
        { x: -100, y: 50, side: 'bottom-left' },    // Bottom left
        { x: 100, y: 50, side: 'bottom-right' },     // Bottom right
        { x: -150, y: 0, side: 'far-left' },     // Far left
        { x: 150, y: 0, side: 'far-right' },      // Far right
        { x: 0, y: -80, side: 'top-center' },      // Top center
        { x: 0, y: 80, side: 'bottom-center' },       // Bottom center
        { x: -80, y: -30, side: 'top-left-diag' },    // Top left diagonal
        { x: 80, y: -30, side: 'top-right-diag' },     // Top right diagonal
        { x: -80, y: 30, side: 'bottom-left-diag' },     // Bottom left diagonal
        { x: 80, y: 30, side: 'bottom-right-diag' }       // Bottom right diagonal
    ];
    
    // Get random position
    const randomPos = positions[Math.floor(Math.random() * positions.length)];
    
    // Apply the movement
    noBtn.style.transform = `translate(${randomPos.x}px, ${randomPos.y}px)`;
    noBtn.style.transition = 'transform 0.3s ease-in-out';
    
    // Add moving animation class for visual effect
    noBtn.classList.add('moving');
    
    // Remove animation class after animation completes
    setTimeout(() => {
        noBtn.classList.remove('moving');
    }, 500);
    
    // Show different picture based on which side the button moved to
    if (noPicture) {
        noPicture.style.display = 'block';
        noPicture.style.animation = 'fadeIn 0.5s ease-in-out';
        
        // Change picture based on side
        const pictureUrls = {
            'top-left': 'meme 1.jfif',
            'top-right': 'meme 2.jfif',
            'bottom-left': 'meme 3.jfif',
            'bottom-right': 'meme 4.jfif',
            'far-left': 'meme 5.jfif',
            'far-right': 'meme 6.jfif',
        };
        
        const img = noPicture.querySelector('img');
        if (img) {
            img.src = pictureUrls[randomPos.side];
        }
    }
    
    // Change button text after a few clicks
    if (noButtonClickCount === 3) {
        noBtn.textContent = "Are you sure?";
    } else if (noButtonClickCount === 5) {
        noBtn.textContent = "Really?";
    } else if (noButtonClickCount === 7) {
        noBtn.textContent = "Please?";
    } else if (noButtonClickCount === 10) {
        noBtn.textContent = "I'll wait...";
    } else if (noButtonClickCount === 15) {
        noBtn.textContent = "Still here...";
    } else if (noButtonClickCount === 20) {
        noBtn.textContent = "Not giving up!";
    }
    
    // Add some fun messages
    if (noButtonClickCount === 1) {
        showTemporaryMessage("Come on, give me a chance! 😊");
    } else if (noButtonClickCount === 3) {
        showTemporaryMessage("I'm not giving up! 💪");
    } else if (noButtonClickCount === 5) {
        showTemporaryMessage("I'll keep trying! ❤️");
    } else if (noButtonClickCount === 7) {
        showTemporaryMessage("You're worth waiting for! 💕");
    } else if (noButtonClickCount === 10) {
        showTemporaryMessage("My love is persistent! 💪❤️");
    } else if (noButtonClickCount === 15) {
        showTemporaryMessage("I'll chase you forever! 🏃‍♂️💕");
    } else if (noButtonClickCount === 20) {
        showTemporaryMessage("You can't escape my love! 😄💕");
    }
}

// Show temporary message
function showTemporaryMessage(message) {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(231, 76, 60, 0.9);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-size: 1.1rem;
        z-index: 1000;
        animation: slideDown 0.5s ease-out;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#temp-message-styles')) {
        const style = document.createElement('style');
        style.id = 'temp-message-styles';
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100px); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(messageEl);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageEl.style.animation = 'slideDown 0.5s ease-out reverse';
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 500);
    }, 3000);
}

// Restart confession
function restartConfession() {
    // Reset variables
    selectedOptions = [];
    noButtonClickCount = 0;
    
    // Reset all selected options
    const selectedButtons = document.querySelectorAll('.option-btn.selected');
    selectedButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Reset continue button
    const continueBtn = document.querySelector('.continue-btn');
    if (continueBtn) {
        continueBtn.disabled = true;
    }
    
    // Reset no button
    const noBtn = document.getElementById('no-btn');
    if (noBtn) {
        noBtn.textContent = "No";
        noBtn.classList.remove('moving');
    }
    
    // Go back to welcome page
    showPage('welcome-page');
}

// Add some romantic effects
function addRomanticEffects() {
    // Add floating hearts occasionally
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every 3 seconds
            createFloatingHeart();
        }
    }, 3000);
}

// Create floating heart
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: 100vh;
        font-size: ${Math.random() * 20 + 15}px;
        z-index: 100;
        pointer-events: none;
        animation: floatUp 4s linear forwards;
    `;
    
    // Add float animation if not exists
    if (!document.querySelector('#heart-animation-styles')) {
        const style = document.createElement('style');
        style.id = 'heart-animation-styles';
        style.textContent = `
            @keyframes floatUp {
                from {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                to {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 4000);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Start romantic effects
    addRomanticEffects();
    
    // Add some interactive effects to frames
    const frames = document.querySelectorAll('.frame');
    frames.forEach(frame => {
        frame.addEventListener('click', function() {
            // Create a simple file input for photo upload
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.style.display = 'none';
            
            input.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        frame.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 7px;">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            document.body.appendChild(input);
            input.click();
            document.body.removeChild(input);
        });
    });
    
    // Add photo upload functionality for love message frame
    const loveFrame = document.querySelector('.love-photo-frame');
    if (loveFrame) {
        loveFrame.addEventListener('click', function() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.style.display = 'none';
            
            input.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        loveFrame.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            document.body.appendChild(input);
            input.click();
            document.body.removeChild(input);
        });
    }
    
    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            const continueBtn = activePage.querySelector('.continue-btn');
            if (continueBtn && !continueBtn.disabled) {
                continueBtn.click();
            }
        }
    }
});

// Add touch support for mobile
document.addEventListener('touchstart', function(e) {
    // Add haptic feedback if supported
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
});
