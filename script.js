// script.js
const scenes = {
    1: document.getElementById('scene1'),
    2: document.getElementById('scene2'),
    3: document.getElementById('scene3'),
    4: document.getElementById('scene4'),
    5: document.getElementById('scene5'),
    6: document.getElementById('scene6')
};

const popup = document.getElementById('popup');
const popupClose = document.getElementById('popupClose');
const choicePopup = document.getElementById('choicePopup');
const choicePopupText = document.getElementById('choicePopupText');
const choicePopupClose = document.getElementById('choicePopupClose');

let currentScene = 1;

// Scene 1: Button handlers
document.getElementById('btnYes').addEventListener('click', () => {
    transitionToScene2();
});

document.getElementById('btnNo').addEventListener('click', () => {
    popup.classList.remove('hidden');
});

popupClose.addEventListener('click', () => {
    popup.classList.add('hidden');
    transitionToScene2();
});

function transitionToScene2() {
    scenes[1].classList.remove('active');
    setTimeout(() => {
        scenes[1].style.display = 'none';
        scenes[2].style.display = 'flex';
        scenes[2].classList.add('active');
        startHeartAnimation();
    }, 1500);
}

// Scene 2: Heart fall, explosion, tree
function startHeartAnimation() {
    const heart = document.getElementById('fallingHeart');
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    const treeContainer = document.getElementById('treeContainer');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Start falling heart
    setTimeout(() => {
        heart.classList.add('animate');
    }, 500);
    
    // Explosion into particles when heart reaches bottom
    setTimeout(() => {
        heart.style.display = 'none';
        createExplosion(ctx, canvas.width / 2, canvas.height * 0.75);
    }, 4500);
    
    // Show tree after particles
    setTimeout(() => {
        canvas.style.opacity = '0';
        canvas.style.transition = 'opacity 2s ease';
        buildHeartTree(treeContainer);
        treeContainer.classList.add('show');
    }, 7000);
    
    // Transition to name reveal
    setTimeout(() => {
        transitionToScene3();
    }, 12000);
}

function createExplosion(ctx, x, y) {
    const particles = [];
    const particleCount = 150;
    
    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 2 + Math.random() * 4;
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity - 3,
            life: 1,
            color: `hsl(${330 + Math.random() * 30}, 100%, ${70 + Math.random() * 20}%)`,
            size: 2 + Math.random() * 3
        });
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        
        let alive = false;
        particles.forEach(p => {
            if (p.life > 0) {
                alive = true;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.05; // gravity
                p.life -= 0.008;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life;
                ctx.fill();
                
                // Glow
                ctx.shadowBlur = 20;
                ctx.shadowColor = p.color;
            }
        });
        
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        
        if (alive) {
            requestAnimationFrame(animateParticles);
        }
    }
    
    animateParticles();
}

function buildHeartTree(container) {
    container.innerHTML = '';
    const tree = document.createElement('div');
    tree.className = 'heart-tree';
    
    // Create trunk
    const trunk = document.createElement('div');
    trunk.style.cssText = `
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 150px;
        background: linear-gradient(to top, #3d1f3d, #5a3a5a);
        border-radius: 10px;
    `;
    tree.appendChild(trunk);
    
    // Create branches and heart leaves in heart shape
    const heartShape = [
        {x: 0, y: 0}, {x: -1, y: -1}, {x: 1, y: -1},
        {x: -2, y: -2}, {x: 2, y: -2}, {x: -1.5, y: -3}, {x: 1.5, y: -3},
        {x: -0.5, y: -4}, {x: 0.5, y: -4}, {x: 0, y: -5},
        {x: -3, y: -1.5}, {x: 3, y: -1.5}, {x: -2.5, y: -2.5}, {x: 2.5, y: -2.5}
    ];
    
    heartShape.forEach((pos, i) => {
        const branch = document.createElement('div');
        branch.className = 'tree-branch';
        const left = 50 + pos.x * 15;
        const bottom = 150 + Math.abs(pos.y) * 25;
        const width = 3;
        const height = 30 + Math.random() * 20;
        
        branch.style.cssText = `
            left: ${left}%;
            bottom: ${bottom}px;
            width: ${width}px;
            height: ${height}px;
            transform: translateX(-50%) rotate(${pos.x * 10}deg);
            opacity: 0;
            animation: branchGrow 1s ease ${i * 0.1}s forwards;
        `;
        tree.appendChild(branch);
        
        // Add heart leaf at end of branch
        const leaf = document.createElement('div');
        leaf.className = 'tree-leaf-heart';
        leaf.innerHTML = '♥';
        leaf.style.cssText = `
            left: ${left}%;
            bottom: ${bottom + height}px;
            transform: translateX(-50%);
            opacity: 0;
            animation: leafAppear 0.8s ease ${i * 0.1 + 0.5}s forwards, leafSway 3s ease-in-out ${i * 0.1 + 1}s infinite;
        `;
        tree.appendChild(leaf);
    });
    
    // Add extra floating hearts around tree
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'tree-leaf-heart';
        heart.innerHTML = '♥';
        heart.style.cssText = `
            left: ${20 + Math.random() * 60}%;
            bottom: ${100 + Math.random() * 300}px;
            font-size: ${8 + Math.random() * 10}px;
            opacity: 0;
            animation: leafAppear 1s ease ${1 + Math.random() * 2}s forwards, leafSway ${2 + Math.random() * 2}s ease-in-out infinite;
        `;
        tree.appendChild(heart);
    }
    
    container.appendChild(tree);
    
    // Add keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes branchGrow {
            from { opacity: 0; transform: translateX(-50%) scaleY(0); }
            to { opacity: 1; transform: translateX(-50%) scaleY(1) rotate(var(--rot, 0deg)); }
        }
        @keyframes leafAppear {
            from { opacity: 0; transform: translateX(-50%) scale(0); }
            to { opacity: 0.8; transform: translateX(-50%) scale(1); }
        }
    `;
    document.head.appendChild(style);
}

// Scene 3: Name reveal
function transitionToScene3() {
    scenes[2].classList.remove('active');
    setTimeout(() => {
        scenes[2].style.display = 'none';
        scenes[3].style.display = 'flex';
        scenes[3].classList.add('active');
        revealName();
    }, 1500);
}

function revealName() {
    const nameContainer = document.getElementById('nameAmina');
    const sparklesContainer = document.querySelector('.sparkles-around');
    const name = 'Amina';
    
    // Create letter spans
    name.split('').forEach((letter, i) => {
        const span = document.createElement('span');
        span.className = 'name-text letter';
        span.textContent = letter;
        span.style.animationDelay = `${i * 0.3}s`;
        nameContainer.appendChild(span);
    });
    
    // Add sparkles
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparkle.style.animationDuration = `${1.5 + Math.random() * 2}s`;
        sparklesContainer.appendChild(sparkle);
    }
    
    // Transition to birthday greeting
    setTimeout(() => {
        transitionToScene4();
    }, 5000);
}

// Scene 4: Birthday typewriter
function transitionToScene4() {
    scenes[3].classList.remove('active');
    setTimeout(() => {
        scenes[3].style.display = 'none';
        scenes[4].style.display = 'flex';
        scenes[4].classList.add('active');
        startTypewriter();
    }, 1500);
}

function startTypewriter() {
    const messages = [
        "I wanted to get you something...",
        "But I realized...",
        "Something made with effort might mean more.",
        "So I built this for you."
    ];
    
    const typeText = document.getElementById('typeText');
    let messageIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    // Add floating hearts background
    const bg = document.createElement('div');
    bg.className = 'floating-hearts-bg';
    scenes[4].appendChild(bg);
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart-bg';
        heart.innerHTML = '♥';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 8}s`;
        heart.style.animationDuration = `${6 + Math.random() * 6}s`;
        heart.style.fontSize = `${15 + Math.random() * 20}px`;
        bg.appendChild(heart);
    }
    
    function type() {
        const currentMessage = messages[messageIndex];
        
        if (!isDeleting) {
            typeText.textContent = currentMessage.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentMessage.length) {
                isDeleting = true;
                setTimeout(type, 1500); // Pause before deleting
                return;
            }
        } else {
            typeText.textContent = currentMessage.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                messageIndex++;
                if (messageIndex >= messages.length) {
                    setTimeout(() => {
                        transitionToScene5();
                    }, 2000);
                    return;
                }
            }
        }
        
        setTimeout(type, isDeleting ? 50 : 100);
    }
    
    setTimeout(type, 1000);
}

// Scene 5: Interactive choices
function transitionToScene5() {
    scenes[4].classList.remove('active');
    setTimeout(() => {
        scenes[4].style.display = 'none';
        scenes[5].style.display = 'flex';
        scenes[5].classList.add('active');
        setupChoices();
    }, 1500);
}

function setupChoices() {
    const choices = {
        note: "Happy Birthday, Amina. You make ordinary days feel special just by being in them. I hope this year gives you every reason to smile.",
        gift: "Congratulations. Your invisible gift has been successfully delivered. Please imagine something you want that you know I can do for you.",
        dont: "You clicked it. I knew curiosity would win."
    };
    
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const choice = btn.dataset.choice;
            choicePopupText.textContent = choices[choice];
            choicePopup.classList.remove('hidden');
        });
    });
    
    choicePopupClose.addEventListener('click', () => {
        choicePopup.classList.add('hidden');
        transitionToScene6();
    });
}

// Scene 6: Final message
function transitionToScene6() {
    scenes[5].classList.remove('active');
    setTimeout(() => {
        scenes[5].style.display = 'none';
        scenes[6].style.display = 'flex';
        scenes[6].classList.add('active');
        showFinalMessage();
    }, 1500);
}

function showFinalMessage() {
    const finalText = document.getElementById('finalText');
    const paragraphs = [
        "I may not have much to give right now...",
        "But I didn't want today to pass without giving you something.",
        "So I gave you my time, my effort, and a little creativity.",
        "Happy birthday, Amina.",
        "I hope today makes you smile."
    ];
    
    paragraphs.forEach((text, i) => {
        const p = document.createElement('div');
        p.className = 'paragraph';
        p.textContent = text;
        p.style.animationDelay = `${i * 2}s`;
        finalText.appendChild(p);
    });
    
    // Add floating particles
    const bg = document.createElement('div');
    bg.className = 'floating-hearts-bg';
    scenes[6].appendChild(bg);
    
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart-bg';
        heart.innerHTML = '♥';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        heart.style.animationDuration = `${8 + Math.random() * 8}s`;
        heart.style.fontSize = `${10 + Math.random() * 15}px`;
        heart.style.color = 'rgba(255,200,200,0.2)';
        bg.appendChild(heart);
    }
}

// Initialize
window.addEventListener('resize', () => {
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});