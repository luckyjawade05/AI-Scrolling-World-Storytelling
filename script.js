// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Simulated AI text generation responses
const aiResponses = {
    scene1: "Scanning viewport... User engagement detected. Constructing narrative pathway Alpha. The digital ether solidifies into form.",
    scene2: "Data node accessed. The system recognizes your presence. Variables shifting. Rewriting history arrays to accommodate new input.",
    conclusion: "Simulation parameters fulfilled. The AI yields control. The repository awaits your fork."
};

// Simulate "typing" effect from an AI
function typeText(elementId, text, speed = 30) {
    const el = document.getElementById(elementId);
    if(!el) return;
    el.innerHTML = '';
    let i = 0;
    
    // Add blinking cursor
    el.innerHTML = '<span class="cursor">|</span>';
    
    const interval = setInterval(() => {
        if (i < text.length) {
            el.innerHTML = text.substring(0, i+1) + '<span class="cursor">|</span>';
            i++;
        } else {
            clearInterval(interval);
            el.innerHTML = text; // remove cursor at the end
        }
    }, speed);
}

// Initialize Animations when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // Remove loading screen
    setTimeout(() => {
        const loader = document.getElementById('loading');
        gsap.to(loader, {
            opacity: 0, 
            duration: 1, 
            onComplete: () => loader.style.display = 'none'
        });
    }, 1000);

    // Global Scroll Progress Bar
    gsap.to("#progress-bar", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3
        }
    });

    // Animate content blocks fading in and moving up
    const sections = gsap.utils.toArray('.story-section .content');
    sections.forEach((section, i) => {
        gsap.to(section, {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
                trigger: section.parentElement,
                start: "top 60%", // trigger when top of section hits 60% of viewport
                toggleActions: "play none none reverse"
            }
        });
    });

    // Hologram interaction in Scene 1
    gsap.to(".hologram-cube", {
        rotationY: 360,
        rotationX: 180,
        scrollTrigger: {
            trigger: "#scene1",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });

    // Trigger Simulated AI Text Generation on scroll
    ScrollTrigger.create({
        trigger: "#scene1",
        start: "top 50%",
        once: true, // Only type once
        onEnter: () => typeText("ai-text-1", aiResponses.scene1)
    });

    ScrollTrigger.create({
        trigger: "#scene2",
        start: "top 50%",
        once: true,
        onEnter: () => typeText("ai-text-2", aiResponses.scene2)
    });

    ScrollTrigger.create({
        trigger: "#conclusion",
        start: "top 60%",
        once: true,
        onEnter: () => typeText("ai-text-3", aiResponses.conclusion)
    });

});
