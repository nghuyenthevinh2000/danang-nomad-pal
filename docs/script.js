document.addEventListener('DOMContentLoaded', () => {

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-state');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden-state').forEach((element) => {
        observer.observe(element);
    });

    // Simulate Chat Interaction in Hero
    const chatContainer = document.getElementById('mock-chat');
    const typingIndicator = document.getElementById('typing-indicator');

    // The sequence of messages
    const sequence = [
        {
            type: 'bot',
            content: `**Toong Co-Working Space Guesthouse** 🏢
- 3 min walk to beach 🏖️
- Fast WiFi (150mbps) ⚡
- $28/night 💰
[View on Map] | [Contact Host via Zalo]

Would you like me to connect you with the host?`,
            delay: 2000 // wait 2s before bot answers
        },
        {
            type: 'user',
            content: `Yes, let's book it.`,
            delay: 4000 // user replies after 4s
        },
        {
            type: 'bot',
            content: `Great! Here is the direct contact for the host. 
**Host:** Minh
**Contact:** <a href="#" style="color:var(--primary-cyan)">Message Minh on Zalo</a>

Let me know if you need info on long-term visas or local meetups!`,
            delay: 2000
        }
    ];

    let step = 0;

    function simulateChat() {
        if (step >= sequence.length) return;

        const currentMsg = sequence[step];

        setTimeout(() => {
            // Remove typing indicator if bot is about to type
            if (currentMsg.type === 'bot') {
                typingIndicator.style.display = 'none';
            }

            // Create new message element
            const msgEl = document.createElement('div');
            msgEl.className = `chat-message ${currentMsg.type}`;
            // Convert newline to br for simple formatting
            msgEl.innerHTML = currentMsg.content.replace(/\n/g, '<br>');

            chatContainer.appendChild(msgEl);

            // Re-append typing indicator at the bottom if next message is bot
            // Or if user just sent a message, show bot typing
            if (step + 1 < sequence.length && sequence[step + 1].type === 'bot') {
                typingIndicator.style.display = 'inline-flex';
                chatContainer.appendChild(typingIndicator);
            }

            // Auto scroll to bottom
            chatContainer.scrollTop = chatContainer.scrollHeight;

            step++;
            simulateChat();

        }, currentMsg.delay);
    }

    // Start simulation when the hero is visible
    setTimeout(() => {
        simulateChat();
    }, 1000);

    // Interactive Persona toggle feature (Optional visual feedback)
    const personaBlocks = document.querySelectorAll('.persona-block');
    personaBlocks.forEach(block => {
        block.addEventListener('mouseenter', () => {
            personaBlocks.forEach(b => b.classList.remove('active'));
            block.classList.add('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // account for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Openclaw Nomad Tab Switcher
    const tabHuman = document.getElementById('tab-human');
    const tabAgent = document.getElementById('tab-agent');
    const panelHuman = document.getElementById('panel-human');
    const panelAgent = document.getElementById('panel-agent');

    if (tabHuman && tabAgent) {
        tabHuman.addEventListener('click', () => {
            tabHuman.classList.add('active');
            tabAgent.classList.remove('active');
            panelHuman.classList.add('active');
            panelAgent.classList.remove('active');
        });

        tabAgent.addEventListener('click', () => {
            tabAgent.classList.add('active');
            tabHuman.classList.remove('active');
            panelAgent.classList.add('active');
            panelHuman.classList.remove('active');
        });
    }
});
