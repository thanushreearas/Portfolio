// Turn pages when click next or prev button
const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

pageTurnBtn.forEach((el, index) => {
    el.onclick = () => {
        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);

        if (pageTurn.classList.contains('turn')) {
            pageTurn.classList.remove('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 - index;
            }, 500);
        }
        else {
            pageTurn.classList.add('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 + index;
            }, 500);
        }
    }
});

const pages=document.querySelectorAll('.book-page.page-right');
const contactMeBtn=document.querySelector('.btn.contact-me');

contactMeBtn.onclick=()=>{
  pages.forEach((page,index)=>{
    setTimeout(() => {
      page.classList.add('turn');
      setTimeout(() => {
        page.style.zIndex=20+index;
      }, 500)
    },(index+1)*200+100)
    })
  }

  // Create reverse index function
let totalPages = pages.length;
let pageNumber = 0;

function reverseIndex() {
    pageNumber--;
    if (pageNumber < 0) {
        pageNumber = totalPages - 1;
    }
}

// Back profile button when click
const backProfileBtn = document.querySelector('.back-profile');

backProfileBtn.onclick = () => {
    pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');

            setTimeout(() => {
              reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
            }, 500);
        }, (index + 1) * 200 + 100);
    })
}

const coverRight = document.querySelector('.cover.cover-right');
const pageLeft = document.querySelector('.book-page.page-left');

// Opening animation (cover right animation)
setTimeout(() => {
    coverRight.classList.add('turn');
}, 2100)

setTimeout(() => {
    coverRight.style.zIndex = -1;
}, 2800)

setTimeout(() => {
    pageLeft.classList.add('turn');
},3200)

// Opening animation (all page right animation)
pages.forEach((_, index) => {
    setTimeout(() => {
        reverseIndex();
        pages[pageNumber].classList.remove('turn');

        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].style.zIndex = 10 + index;
        }, 500);

    }, (index + 1) * 200 + 2100);
});

startRotateFrom(0);
startRotateFrom(6);

// Remove skill descriptions and modal logic for skills

// Skill descriptions
const skillDescriptions = {
    HTML: "HTML (HyperText Markup Language) is the standard markup language for creating web pages and web applications.",
    CSS: "CSS (Cascading Style Sheets) is used to style and layout web pages, including colors, fonts, and spacing.",
    JS: "JavaScript is a programming language that enables interactive web pages and is an essential part of web applications.",
    Python: "Python is a versatile, high-level programming language known for its readability and wide range of applications.",
    Java: "Java is a popular, object-oriented programming language used for building robust, scalable applications.",
    MySQL: "MySQL is an open-source relational database management system for storing and managing data.",
    Flutter: "Flutter is an open-source UI toolkit by Google for building natively compiled applications for mobile, web, and desktop from a single codebase.",
    Canva: "Canva is a graphic design platform used to create social media graphics, presentations, posters, and other visual content."
};

// Modal logic
document.querySelectorAll('.skill-box').forEach(box => {
    box.addEventListener('click', function() {
        const skill = this.getAttribute('data-skill');
        document.getElementById('modalSkillTitle').textContent = skill;
        document.getElementById('modalSkillDesc').textContent = skillDescriptions[skill] || "No description available.";
        document.getElementById('skillModal').style.display = 'block';
    });
});

document.getElementById('closeModal').onclick = function() {
    document.getElementById('skillModal').style.display = 'none';
};

// Optional: Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('skillModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Add at the end of script.js - doesn't interfere with existing code
particlesJS('particles-js', {
    particles: {
        number: { value: 80 },
        color: { value: '#00abf0' },
        shape: { type: 'circle' },
        opacity: { value: 0.5 },
        size: { value: 3 },
        move: { enable: true, speed: 2 }
    }
});

// Add at the end - extends existing functionality without changing it
let soundEnabled = false;

document.getElementById('sound-toggle').onclick = function() {
    soundEnabled = !soundEnabled;
    this.textContent = soundEnabled ? '🔊' : '🔇';
};

// Enhance existing page turn buttons with sound (doesn't change existing logic)
const originalPageTurnLogic = document.querySelectorAll('.nextprev-btn');
originalPageTurnLogic.forEach(btn => {
    btn.addEventListener('click', function() {
        if (soundEnabled) {
            // Simple beep sound using Web Audio API
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        }
    });
});

// Add cursor trail effect - completely independent
document.addEventListener('mousemove', function(e) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.transform = 'scale(0)';
        setTimeout(() => trail.remove(), 300);
    }, 100);
});
