document.addEventListener("DOMContentLoaded", () => {
    // Scene Elements
    const scenes = {
        envelope: document.getElementById('scene-envelope'),
        letter: document.getElementById('scene-letter'),
        celebration: document.getElementById('scene-celebration'),
        gift: document.getElementById('scene-gift'),
        loading: document.getElementById('scene-loading'),
        rickroll: document.getElementById('scene-rickroll'),
        confession: document.getElementById('scene-confession')
    };

    // UI Elements
    const envelopeBtn = document.getElementById('envelope-btn');
    const typewriterText = document.getElementById('typewriter-text');
    const choiceButtons = document.getElementById('choice-buttons');
    const btnForgive = document.getElementById('btn-forgive');
    const btnNotYet = document.getElementById('btn-not-yet');
    const btnOpenGift = document.getElementById('btn-open-gift');
    const progressFill = document.getElementById('progress-fill');
    const rickrollVideo = document.getElementById('rickroll-video');
    const yeheyAudio = document.getElementById('yehey-audio');
    const confessionText = document.getElementById('confession-text');

    // Letter Lines
    const letterLines = [
        "Dear Jamia,",
        "Crush po kita.",
        "Can we get to know each other po?",
        "— Rayver ❤️"
    ];

    // Lines for the quiet, real confession after the rickroll joke
    const confessionLines = [
        "sorry talaga, super nakakahiya tuloy HAHAHAHAHAHAHAHA"
    ];

    // Evasive Button Texts & Reactions
    const notYetTexts = [
        "Not Yet", "Hoy 😭", "Sure ka?", 
        "Click mo na yung isa 😂", "Pleaseee 🥺", 
        "Wag naman", "HAHAHA", "Di mo ko mahuhuli"
    ];

    const reactions = [
        "Aray!", "Bawal!", "Nice try HAHAHA", 
        "Pindutin mo yung Forgive Me!", "Kainis ba? 😂", 
        "Wag makulit!", "Masyado kang mabagal 😂"
    ];

    // Helper: Switch Scene
    function switchScene(hideScene, showScene) {
        hideScene.classList.remove('active');
        setTimeout(() => {
            showScene.classList.add('active');
        }, 800); 
    }

    // 1. Envelope Click
    envelopeBtn.addEventListener('click', () => {
        envelopeBtn.style.pointerEvents = 'none'; 
        envelopeBtn.classList.add('open');

        setTimeout(() => {
            switchScene(scenes.envelope, scenes.letter);
            setTimeout(startTypewriter, 1000); 
        }, 2000);
    });

    // 2. Typewriter Effect
    async function startTypewriter() {
        typewriterText.innerHTML = '';
        
        for (let i = 0; i < letterLines.length; i++) {
            const p = document.createElement('p');
            typewriterText.appendChild(p);
            await typeLine(p, letterLines[i]);
            await delay(400); 
        }
        choiceButtons.classList.remove('hidden');
    }

    function typeLine(element, text) {
        return new Promise(resolve => {
            let i = 0;
            const interval = setInterval(() => {
                element.innerHTML += text.charAt(i);
                i++;
                if (i >= text.length) {
                    clearInterval(interval);
                    resolve();
                }
            }, 45); 
        });
    }

    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // 3b. Confession Typewriter (after the rickroll joke)
    async function startConfessionTypewriter() {
        confessionText.innerHTML = '';
        for (let i = 0; i < confessionLines.length; i++) {
            const p = document.createElement('p');
            confessionText.appendChild(p);
            await typeLine(p, confessionLines[i]);
            await delay(400);
        }
    }

    // "Sad trombone" meme sound, synthesized so no audio file is needed
    function playSadTrombone() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const notes = [311.13, 293.66, 277.18, 261.63]; // descending "wah wah wah waaah"
            const noteDuration = 0.35;
            const master = ctx.createGain();
            master.gain.value = 0.2;
            master.connect(ctx.destination);

            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                osc.type = 'sawtooth';
                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.value = 900;
                osc.connect(filter);
                filter.connect(master);

                const startTime = ctx.currentTime + i * noteDuration;
                const isLast = i === notes.length - 1;
                const dur = isLast ? noteDuration * 2.4 : noteDuration;

                osc.frequency.setValueAtTime(freq, startTime);
                if (isLast) {
                    // Let the last note droop and wobble for comedic effect
                    osc.frequency.linearRampToValueAtTime(freq * 0.92, startTime + dur);
                }
                osc.start(startTime);
                osc.stop(startTime + dur);
            });
        } catch (e) {
            console.log("Web Audio not supported", e);
        }
    }

    // 3. Evasive "Not Yet" Button & Reactions
    function spawnReaction(x, y) {
        const reaction = document.createElement('div');
        reaction.classList.add('reaction-toast');
        reaction.innerText = reactions[Math.floor(Math.random() * reactions.length)];
        
        // Offset reaction randomly around cursor
        const offsetX = (Math.random() - 0.5) * 40;
        reaction.style.left = `${x - 40 + offsetX}px`;
        reaction.style.top = `${y - 40}px`;
        document.body.appendChild(reaction);

        setTimeout(() => {
            reaction.remove();
        }, 800);
    }

    function dodgeButton(e) {
        let cursorX = window.innerWidth / 2;
        let cursorY = window.innerHeight / 2;
        
        if (e) {
            cursorX = e.clientX || (e.touches && e.touches[0].clientX) || cursorX;
            cursorY = e.clientY || (e.touches && e.touches[0].clientY) || cursorY;
        }

        spawnReaction(cursorX, cursorY);

        btnNotYet.style.position = 'fixed';
        const safeMargin = 60;
        const maxX = window.innerWidth - btnNotYet.clientWidth - safeMargin;
        const maxY = window.innerHeight - btnNotYet.clientHeight - safeMargin;
        
        const randomX = Math.max(safeMargin, Math.floor(Math.random() * maxX));
        const randomY = Math.max(safeMargin, Math.floor(Math.random() * maxY));

        btnNotYet.style.left = `${randomX}px`;
        btnNotYet.style.top = `${randomY}px`;

        const randomText = notYetTexts[Math.floor(Math.random() * notYetTexts.length)];
        btnNotYet.innerText = randomText;
    }

    // Unlimited dodge triggers
    btnNotYet.addEventListener('mouseover', dodgeButton);
    btnNotYet.addEventListener('mouseenter', dodgeButton); // Extra safety for desktop
    btnNotYet.addEventListener('click', dodgeButton);
    btnNotYet.addEventListener('touchstart', (e) => {
        e.preventDefault(); 
        dodgeButton(e);
    }, {passive: false});

    // 4. "Forgive Me" Button
    btnForgive.addEventListener('click', () => {
        choiceButtons.classList.add('hidden');
        switchScene(scenes.letter, scenes.celebration);
        
        yeheyAudio.play().catch(e => console.log("Audio autoplay prevented"));
        createConfetti();

        setTimeout(() => {
            switchScene(scenes.celebration, scenes.gift);
        }, 3500);
    });

    function createConfetti() {
        const colors = ['#6e2236', '#8b3a4f', '#c9a227', '#e8cf8a', '#ece0c0', '#3d2b1f'];
        for (let i = 0; i < 120; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-15px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
            confetti.style.opacity = Math.random() + 0.5;
            
            // Randomly flip some confetti pieces for better effect
            if(Math.random() > 0.5) confetti.style.borderRadius = '50%';

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }

    function startRickRoll() {
        setTimeout(() => {
            switchScene(scenes.rickroll, scenes.confession);
            startConfessionTypewriter();
        }, 3000);
    }

    // 5. Gift Scene
    btnOpenGift.addEventListener('click', () => {
        switchScene(scenes.gift, scenes.loading);
        
        setTimeout(() => {
            progressFill.style.width = '100%';
        }, 100);

        setTimeout(() => {
            switchScene(scenes.loading, scenes.rickroll);
            startRickRoll();
        }, 3100);
    });
});
