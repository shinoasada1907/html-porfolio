/* ==========================================================================
   INTERACTIVE SCRIPTS - WILD CAMPFIRE EXPEDITION JOURNAL
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Custom Smooth Mouse Cursor (Chalk Circle)
       ========================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    });
    
    function animateCursor() {
        if (cursor) {
            const lerpFactor = 0.12;
            cursorX += (mouseX - cursorX) * lerpFactor;
            cursorY += (mouseY - cursorY) * lerpFactor;
            
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover interactive scaling
    const hoverElements = document.querySelectorAll('a, button, [data-tilt], .bar-outer, #signaturePad');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursor) {
                cursor.style.width = '60px';
                cursor.style.height = '60px';
                cursor.style.borderStyle = 'solid'; // Change dashed to solid on hover
                cursor.style.borderColor = 'var(--camp-fire-orange)';
                cursor.style.backgroundColor = 'rgba(255, 77, 0, 0.05)';
            }
            if (cursorDot) {
                cursorDot.style.backgroundColor = 'var(--camp-fire-orange)';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1.8)';
            }
        });
        
        el.addEventListener('mouseleave', () => {
            if (cursor) {
                cursor.style.width = '36px';
                cursor.style.height = '36px';
                cursor.style.borderStyle = 'dashed';
                cursor.style.borderColor = 'var(--camp-fire-orange)';
                cursor.style.backgroundColor = 'transparent';
            }
            if (cursorDot) {
                cursorDot.style.backgroundColor = 'var(--trail-khaki)';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            }
        });
    });

    /* ==========================================
       2. Mobile Navigation Toggle
       ========================================== */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (mobileToggle && mobileNavOverlay) {
        const toggleMenu = () => {
            mobileToggle.classList.toggle('active');
            mobileNavOverlay.classList.toggle('active');
            document.body.classList.toggle('overflow-hidden');
        };
        
        mobileToggle.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    /* ==========================================
       3. Expedition logs counter trigger (IntersectionObserver)
       ========================================== */
    const journalSection = document.getElementById('journal');
    const counterElements = document.querySelectorAll('.counter');
    let countersAnimated = false;
    
    const animateCounters = () => {
        counterElements.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2200; // Slow, organic field note recording speed
            const startTime = performance.now();
            
            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Slow ease out
                const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                const current = Math.floor(ease * target);
                
                counter.textContent = current;
                
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target;
                }
            };
            
            requestAnimationFrame(update);
        });
    };
    
    if (journalSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                }
            });
        }, { threshold: 0.25 });
        
        observer.observe(journalSection);
    }

    /* ==========================================
       4. Backpack Inventory Charging Progress Bars
       ========================================== */
    const skillsSection = document.getElementById('skills');
    const barInners = document.querySelectorAll('.bar-inner');
    let skillsAnimated = false;
    
    const animateSkills = () => {
        barInners.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth;
        });
    };
    
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !skillsAnimated) {
                    animateSkills();
                    skillsAnimated = true;
                }
            });
        }, { threshold: 0.25 });
        
        observer.observe(skillsSection);
    }

    /* ==========================================
       5. 3D Paper Card Tilt Effects
       ========================================== */
    const tiltCards = document.querySelectorAll('[data-tilt]');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            const xPercent = (mouseX / width) - 0.5;
            const yPercent = (mouseY / height) - 0.5;
            
            const maxTilt = 8; // Distressed loose paper float angle
            const tiltX = (yPercent * maxTilt).toFixed(2);
            const tiltY = (xPercent * -maxTilt).toFixed(2);
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });

    /* ==========================================
       6. Campfire Orange Signature Canvas
       ========================================== */
    const canvas = document.getElementById('signaturePad');
    const clearButton = document.getElementById('clearSignature');
    
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        let lastX = 0, lastY = 0;
        
        const resizeCanvas = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = 150;
            
            ctx.strokeStyle = '#FF4D00'; // Campfire Orange ink
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        const startDrawing = (x, y) => {
            isDrawing = true;
            lastX = x;
            lastY = y;
        };
        
        const draw = (x, y) => {
            if (!isDrawing) return;
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(x, y);
            ctx.stroke();
            lastX = x;
            lastY = y;
        };
        
        const stopDrawing = () => {
            isDrawing = false;
        };
        
        // Mouse binding
        canvas.addEventListener('mousedown', (e) => {
            const rect = canvas.getBoundingClientRect();
            startDrawing(e.clientX - rect.left, e.clientY - rect.top);
        });
        
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            draw(e.clientX - rect.left, e.clientY - rect.top);
        });
        
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseleave', stopDrawing);
        
        // Touch events
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const touch = e.touches[0];
            startDrawing(touch.clientX - rect.left, touch.clientY - rect.top);
        }, { passive: false });
        
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const touch = e.touches[0];
            draw(touch.clientX - rect.left, touch.clientY - rect.top);
        }, { passive: false });
        
        canvas.addEventListener('touchend', stopDrawing);
        
        if (clearButton) {
            clearButton.addEventListener('click', () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            });
        }
    }

    /* ==========================================
       7. Fiery Campfire Orange Confetti Emitter
       ========================================== */
    const registerForm = document.getElementById('registerForm');
    const celebrationOverlay = document.getElementById('celebrationOverlay');
    const closeCelebration = document.getElementById('closeCelebration');
    
    const emitWildConfetti = (container) => {
        const colors = ['#FF4D00', '#CFBFA3', '#E4D8C4', '#12100E'];
        const particleCount = 120;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            
            const size = Math.random() * 8 + 4;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const startX = Math.random() * 100;
            const duration = Math.random() * 2.3 + 1.5;
            const delay = Math.random() * 0.3;
            
            particle.style.cssText = `
                position: absolute;
                top: -20px;
                left: ${startX}vw;
                width: ${size}px;
                height: ${size}px;
                background-color: ${color};
                border-radius: ${Math.random() > 0.5 ? '50%' : '1px'};
                box-shadow: 0 0 10px ${color === '#FF4D00' ? 'var(--camp-fire-glow)' : 'transparent'};
                opacity: ${Math.random() * 0.7 + 0.3};
                transform: rotate(${Math.random() * 360}deg);
                z-index: 105;
                pointer-events: none;
                animation: fireFallDown ${duration}s linear ${delay}s forwards;
            `;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, (duration + delay) * 1000);
        }
    };
    
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
        @keyframes fireFallDown {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(110vh) rotate(720deg);
                opacity: 0;
            }
        }
        .overflow-hidden {
            overflow: hidden !important;
        }
    `;
    document.head.appendChild(styleSheet);

    if (registerForm && celebrationOverlay) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerHTML = '<span>SEALING REGISTER logBOOK SHEET...</span>';
            
            setTimeout(() => {
                celebrationOverlay.classList.add('active');
                document.body.classList.add('overflow-hidden');
                
                emitWildConfetti(celebrationOverlay);
                
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.innerHTML = originalText;
            }, 1300);
        });
        
        if (closeCelebration) {
            closeCelebration.addEventListener('click', () => {
                celebrationOverlay.classList.remove('active');
                document.body.classList.remove('overflow-hidden');
                
                registerForm.reset();
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                }
                
                document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
            });
        }
    }
});
