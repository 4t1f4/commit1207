const matrixWords = [
    'Humaira','Python', 'Java', '12-07-2026', 'JavaScript', 'TypeScript', 'C++', '12-07-2007', 'C#', 'Go', 'Humaira', 'Rust', 'Kotlin', 'Swift', 
    'React', 'Next.js', 'Flask', 'Django', '12-07-2007','Node.js', 'Express', 'MongoDB', '12-07-2007', 'PostgreSQL', 
    'MySQL', 'Humaira', '12-07-2026', 'Redis', 'Docker', 'Humaira', 'Kubernetes', 'Git', 'GitHub', 'Linux', 'JSON', 'REST API', 
    '12-07-2026', 'HTML', 'Humaira', 'CSS', 'Tailwind', 'Bootstrap', 'Firebase', '12-07-2026', 'SQLite', 'Algorithm', 
    'Data Structures', 'Binary', 'CLI', '12-07-2026'
];

let typed1 = null;
let typed2 = null;

document.addEventListener("DOMContentLoaded", () => {
    initCustomCursor();
    initParticles();
    spawnFloatingWords();
    AOS.init({ duration: 800, once: true });

    document.getElementById('submitAuthBtn').addEventListener('click', processAuthentication);
    document.getElementById('authToken').addEventListener('keypress', (e) => {
        if(e.key === 'Enter') processAuthentication();
    });
    document.getElementById('closeArchiveBtn').addEventListener('click', resetArchiveSystem);
});




function initCustomCursor() {

    if(window.innerWidth <= 768){
        return;
    }

    const cursor = document.getElementById('custom-cursor');
    const blur = document.getElementById('custom-cursor-blur');

    document.addEventListener('mousemove',(e)=>{

        gsap.to(cursor,{
            x:e.clientX,
            y:e.clientY,
            duration:0
        });

        gsap.to(blur,{
            x:e.clientX,
            y:e.clientY,
            duration:0.1
        });

    });

    document.addEventListener('click',(e)=>{

        let ripple=document.createElement('div');

        ripple.className="ripple";
        ripple.style.left=e.clientX+"px";
        ripple.style.top=e.clientY+"px";

        document.body.appendChild(ripple);

        setTimeout(()=>{
            ripple.remove();
        },800);

    });

}

function initParticles() {
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#00f2fe" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.15, "random": true },
            "size": { "value": 2, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#4facfe", "opacity": 0.05, "width": 1 },
            "move": { "enable": true, "speed": 1, "direction": "none", "random": true, "straight": false, "out_mode": "out" }
        },
        "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": false } } },
        "retina_detect": true
    });
}



function switchView(targetId) {
    const activeSection = document.querySelector('.view-section.active');
    const targetSection = document.getElementById(`view-${targetId}`);
    
    if(!targetSection) return;

    gsap.to(activeSection, { opacity: 0, duration: 0.3, onComplete: () => {
        activeSection.classList.remove('active');
        targetSection.classList.add('active');
        gsap.to(targetSection, { opacity: 1, duration: 0.4 });
        
        if(targetId === 4) triggerSequencePage4();
        if(targetId === 8) triggerSequencePage8();
        if(targetId === 6 || targetId === 7) AOS.refresh();
    }});
}

function processAuthentication() {
    const tokenInput = document.getElementById('authToken').value.trim();
    const errorLog = document.getElementById('authError');
    const loaderSeq = document.getElementById('authLoader');
    
    errorLog.style.display = 'none';
    
    if (/^12-07/.test(tokenInput)) {
        loaderSeq.style.display = 'block';
        const lines = document.querySelectorAll('.loader-line');
        
        lines.forEach((line, index) => {
            gsap.to(line, { opacity: 1, x: 5, duration: 0.2, delay: index * 0.45, onComplete: () => {
                if(index === lines.length - 1) {
                    setTimeout(() => { switchView(2); }, 600);
                }
            }});
        });
    } else {
        errorLog.innerHTML = `<strong>401 Unauthorized</strong><br>No matching memory hash found.<br>This archive was created for someone else.`;
        errorLog.style.display = 'block';
        gsap.fromTo(".auth-box", { x: -10 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true, onComplete: () => {
            gsap.set(".auth-box", { x: 0 });
        }});
    }
}

function restrictFolder(name) {
    const err = document.getElementById('folderError');
    err.innerText = `Permission Restricted. Directory ${name} requires higher clearance tier.`;
    err.style.display = 'block';
    gsap.fromTo(err, { opacity: 0 }, { opacity: 1, duration: 0.3 });
}

function restrictFile(name) {
    const err = document.getElementById('fileError');
    err.innerText = `No record found inside block map node definitions for ${name}.`;
    err.style.display = 'block';
    gsap.fromTo(err, { opacity: 0 }, { opacity: 1, duration: 0.3 });
}

function openValidRecord() {
    document.getElementById('fileError').style.display = 'none';
    switchView(4);
}

function triggerSequencePage4() {
    if(typed1) typed1.destroy();
    document.getElementById('textSequence1').innerHTML = `<span id="typedElement1"></span>`;
    
    typed1 = new Typed('#typedElement1', {
        strings: [
            '"Some dates become memorable because of the people attached to them."^1000<br><br>"This happened to become one of them."^1000<br><br>"Nothing more."'
        ],
        typeSpeed: 35,
        showCursor: true,
        cursorChar: '_',
        contentType: 'html'
    });
}

function triggerSequencePage8() {
    if (typed2) typed2.destroy();

    document.getElementById('textSequence2').innerHTML =
        `<span id="typedElement2"></span>`;

    typed2 = new Typed('#typedElement2', {
        strings: [
            `"Not every record needs a reason."^1200<br><br>
            "Some simply stay because deleting them never seemed necessary."^1200<br><br>
            "Certain dates quietly become part of the system."^1000<br><br>
            "This happened to be one of them."^1200<br><br>
            <span style="color:#ff007f">
            > Saving final snapshot...<br>
            > Archive integrity verified.<br>
            > Record preserved.
            </span>`
        ],
        typeSpeed: 35,
        showCursor: true,
        cursorChar: "█",
        contentType: "html"
    });
}

function toggleLog(element) {
    element.classList.toggle('log-log-open');
    const icon = element.querySelector('.log-header i');
    if(element.classList.contains('log-log-open')) {
        icon.className = "fa-solid fa-chevron-up";
    } else {
        icon.className = "fa-solid fa-chevron-down";
    }
}

function resetArchiveSystem() {
    document.getElementById('authToken').value = '';
    document.getElementById('authError').style.display = 'none';
    document.getElementById('folderError').style.display = 'none';
    document.getElementById('fileError').style.display = 'none';
    document.getElementById('authLoader').style.display = 'none';
    
    document.querySelectorAll('.loader-line').forEach(el => el.style.opacity = '0');
    
    if(typed1) typed1.destroy();
    if(typed2) typed2.destroy();

    switchView(1);
}

function spawnFloatingWords() {
    const matrixContainer = document.getElementById('word-matrix');
    matrixContainer.innerHTML = ''; 
    const wordCount = window.innerWidth <= 768 ? 20 : 55;
    const authBox = document.querySelector('.auth-box');
    const elementsArray = [];

    for (let i = 0; i < wordCount; i++) {
        let wordEl = document.createElement('div');
        wordEl.className = 'floating-word';
        wordEl.innerText = matrixWords[Math.floor(Math.random() * matrixWords.length)];
        
        wordEl.style.left = `${Math.random() * 100}%`;
        wordEl.style.top = `${Math.random() * 100}%`;
        matrixContainer.appendChild(wordEl);

        // Constant background movement
        let floatTween = gsap.to(wordEl, {
            x: () => (Math.random() - 0.5) * 200,
            y: () => (Math.random() - 0.5) * 200,
            duration: () => Math.random() * 6 + 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        wordEl.floatTween = floatTween;
        wordEl.isFleeing = false;
        elementsArray.push(wordEl);
    }



    if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
        const radius = 80; 

        elementsArray.forEach(word => {
            if (word.isFleeing) return; 

            const rect = word.getBoundingClientRect();
            const wordX = rect.left + rect.width / 2;
            const wordY = rect.top + rect.height / 2;

            const distanceX = e.clientX - wordX;
            const distanceY = e.clientY - wordY;
            const distance = Math.hypot(distanceX, distanceY);

            if (distance < radius) {
                word.isFleeing = true;
                word.floatTween.pause();

                const angle = Math.atan2(distanceY, distanceX);
                const pushDist = 150; 
                const targetX = gsap.getProperty(word, "x") - Math.cos(angle) * pushDist;
                const targetY = gsap.getProperty(word, "y") - Math.sin(angle) * pushDist;

                gsap.to(word, {
                    x: targetX,
                    y: targetY,
                    duration: 0.4,
                    ease: "power2.out",
                    onComplete: () => {
                        gsap.to(word, {
                            duration: 0.8,
                            onComplete: () => {
                                word.isFleeing = false;
                                word.floatTween.invalidate().restart();
                            }
                        });
                    }
                });
            }
        });
    });




    function checkAuthBoxCollisions() {
        if (authBox && authBox.offsetParent !== null) {
            const boxRect = authBox.getBoundingClientRect();
            const buffer = 15; 

            elementsArray.forEach(word => {
                const wordRect = word.getBoundingClientRect();

              
                if (
                    wordRect.right >= boxRect.left - buffer &&
                    wordRect.left <= boxRect.right + buffer &&
                    wordRect.bottom >= boxRect.top - buffer &&
                    wordRect.top <= boxRect.bottom + buffer
                ) {
                    
                    word.floatTween.pause();
                    word.isFleeing = true;

                    
                    const boxCenterX = boxRect.left + boxRect.width / 2;
                    const boxCenterY = boxRect.top + boxRect.height / 2;
                    const wordCenterX = wordRect.left + wordRect.width / 2;
                    const wordCenterY = wordRect.top + wordRect.height / 2;

                    const bounceAngle = Math.atan2(wordCenterY - boxCenterY, wordCenterX - boxCenterX);
                    const bounceDist = 120;

                    const escapeX = gsap.getProperty(word, "x") + Math.cos(bounceAngle) * bounceDist;
                    const escapeY = gsap.getProperty(word, "y") + Math.sin(bounceAngle) * bounceDist;

                    
                    gsap.to(word, {
                        x: escapeX,
                        y: escapeY,
                        duration: 0.5,
                        ease: "power1.out",
                        onComplete: () => {
                            word.isFleeing = false;
                            word.floatTween.invalidate().restart(); 
                        }
                    });
                }
            });
        }
        requestAnimationFrame(checkAuthBoxCollisions);
    }

    
    requestAnimationFrame(checkAuthBoxCollisions);
}
}