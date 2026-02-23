document.addEventListener('DOMContentLoaded', () => {
    const coverPage = document.getElementById('cover');
    const messagePage = document.getElementById('message');
    const openBtn = document.getElementById('open-btn');
    const backBtn = document.getElementById('back-btn');
    const galleryBtn = document.getElementById('gallery-btn');
    const galleryPage = document.getElementById('gallery');
    const galleryBackBtn = document.getElementById('gallery-back-btn');
    const musicBtn = document.getElementById('music-btn');

    // YouTube Player State
    let player;
    let isMusicPlaying = false;

    // Function to switch pages
    const switchPage = (fromPage, toPage) => {
        fromPage.classList.remove('active');
        fromPage.classList.add('hidden');

        // Wait for transition before showing next page fully
        setTimeout(() => {
            toPage.classList.remove('hidden');
            // Small delay to ensure DOM update before adding active class for animation
            requestAnimationFrame(() => {
                toPage.classList.add('active');
            });
        }, 300); // 300ms matches part of the transition duration for smoother feel
    };

    // Initialize YouTube Player
    window.onYouTubeIframeAPIReady = function () {
        player = new YT.Player('youtube-player', {
            height: '0',
            width: '0',
            videoId: '49Kk3F0P2M4', // Una canción de piano romántica muy bonita
            playerVars: {
                'autoplay': 0,
                'controls': 0,
                'loop': 1,
                'playlist': '49Kk3F0P2M4'
            },
            events: {
                'onReady': onPlayerReady,
                'onStateChange': onPlayerStateChange
            }
        });
    };

    function onPlayerReady(event) {
        console.log("YouTube Player is ready");
    }

    function onPlayerStateChange(event) {
        if (event.data == YT.PlayerState.ENDED) {
            player.playVideo();
        }
    }

    // Play Music Function
    const playMusic = () => {
        if (player && player.playVideo) {
            player.playVideo();
            player.setVolume(50);
            isMusicPlaying = true;
            musicBtn.classList.add('playing');
            musicBtn.classList.remove('hidden');
        }
    };

    // Toggle Music
    musicBtn.addEventListener('click', () => {
        if (isMusicPlaying) {
            player.pauseVideo();
            musicBtn.classList.remove('playing');
            musicBtn.innerHTML = '🔇'; // Muted icon
            musicBtn.style.opacity = '0.5';
        } else {
            player.playVideo();
            musicBtn.classList.add('playing');
            musicBtn.innerHTML = '🎵'; // Playing icon
            musicBtn.style.opacity = '1';
        }
        isMusicPlaying = !isMusicPlaying;
    });

    openBtn.addEventListener('click', () => {
        switchPage(coverPage, messagePage);
        createConfetti();
        playMusic();
    });

    backBtn.addEventListener('click', () => {
        switchPage(messagePage, coverPage);
    });

    galleryBtn.addEventListener('click', () => {
        switchPage(messagePage, galleryPage);
    });

    galleryBackBtn.addEventListener('click', () => {
        switchPage(galleryPage, messagePage);
    });

    // Advanced confetti effect
    function createConfetti() {
        const colors = ['#64FFDA', '#FFD700', '#E6F1FF', '#FF6B6B', '#FF69B4']; // Added pinks/reds for romance
        const container = document.querySelector('.confetti-container') || document.body;
        const confettiCount = 100;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            // Random properties
            const bg = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 10 + 5 + 'px';
            const left = Math.random() * 100 + 'vw';
            const animDuration = Math.random() * 3 + 2 + 's';
            const animDelay = Math.random() * 2 + 's';

            // Styles
            confetti.style.position = 'absolute';
            confetti.style.width = size;
            confetti.style.height = size;
            confetti.style.backgroundColor = bg;
            confetti.style.left = left;
            confetti.style.top = '-20px';
            confetti.style.opacity = Math.random() + 0.5;
            confetti.style.zIndex = '5';
            confetti.style.pointerEvents = 'none';

            // Randomly make some hearts or circles
            const shape = Math.random();
            if (shape > 0.6) {
                confetti.style.borderRadius = '50%'; // Circle
            } else if (shape > 0.3) {
                // Heart shape approximation usually needs pseudo-elements or SVG, 
                // but for simple CSS we can use a clip-path or character.
                // Let's use simple squares/circles and add rotation for now, 
                // and maybe clip-path for hearts if browser support allows simpler implementation.
                // For now, let's stick to geometric variety + rotation.
                confetti.style.borderRadius = '0%'; // Square
            } else {
                // Triangle
                confetti.style.width = '0';
                confetti.style.height = '0';
                confetti.style.backgroundColor = 'transparent';
                confetti.style.borderLeft = '5px solid transparent';
                confetti.style.borderRight = '5px solid transparent';
                confetti.style.borderBottom = `10px solid ${bg}`;
                confetti.style.borderRadius = '0';
            }

            // Animation
            // We'll define a keyframe in JS to avoid cluttering CSS or use inline styles for dynamic values
            confetti.style.transition = `top ${animDuration} ease-in, transform ${animDuration} linear, opacity ${animDuration} ease-out`;

            container.appendChild(confetti);

            // Trigger animation
            setTimeout(() => {
                confetti.style.top = '110vh';
                confetti.style.transform = `rotate(${Math.random() * 360}deg) translateX(${Math.random() * 50 - 25}px)`;
                confetti.style.opacity = '0';
            }, 50 + parseFloat(animDelay) * 1000);

            // Cleanup
            setTimeout(() => {
                confetti.remove();
            }, parseFloat(animDuration) * 1000 + parseFloat(animDelay) * 1000 + 100);
        }
    }

    // Floating Hearts Background
    function initHearts() {
        const container = document.createElement('div');
        container.classList.add('heart-background');
        document.body.appendChild(container);

        // Aumentar la frecuencia (cada 300ms en lugar de cada 1000ms)
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '❤️';

            const size = Math.random() * 30 + 15 + 'px';
            const left = Math.random() * 100 + 'vw';
            const duration = Math.random() * 8 + 5 + 's'; // Un poco más rápido

            heart.style.fontSize = size;
            heart.style.left = left;
            heart.style.bottom = '-50px';
            heart.style.animationDuration = duration;
            heart.style.opacity = Math.random() * 0.6 + 0.2;

            container.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, parseFloat(duration) * 1000);
        }, 300);
    }

    initHearts();
});
