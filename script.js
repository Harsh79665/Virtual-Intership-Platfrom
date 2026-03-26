// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {

    // ===== Mobile Menu Toggle =====
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ===== Navbar Scroll Effect =====
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== Active Nav Link Highlight =====
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-links a');

    function setActiveLink() {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);
    setActiveLink();

    // ===== Fade-In on Scroll (Intersection Observer) =====
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ===== FAQ Accordion =====
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;
            const isActive = item.classList.contains('active');

            // Close all items first
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-content').style.maxHeight = null;
            });

            // Open clicked item if it wasn't already open
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // ===== YouTube Video Modal =====
    const videoModal = document.getElementById('videoModal');
    const videoIframe = document.getElementById('videoIframe');
    const videoTitle = document.getElementById('videoTitle');
    const videoCloseBtn = document.getElementById('videoCloseBtn');
    const videoBackdrop = videoModal.querySelector('.video-modal-backdrop');
    const videoLoader = document.getElementById('videoLoader');
    const videoWrapper = document.getElementById('videoWrapper');
    const videoError = document.getElementById('videoError');
    const videoFallbackLink = document.getElementById('videoFallbackLink');
    const watchButtons = document.querySelectorAll('.btn-watch');

    let currentVideoId = '';
    let loadTimeout = null;

    // Validate YouTube video ID format (11 characters, alphanumeric + - _)
    function isValidVideoId(id) {
        return /^[A-Za-z0-9_-]{11}$/.test(id);
    }

    // Extract video ID from various YouTube URL formats
    function extractVideoId(input) {
        if (!input) return null;
        input = input.trim();

        // Already a valid ID
        if (isValidVideoId(input)) return input;

        // Try to parse as URL
        try {
            const url = new URL(input);
            // youtube.com/watch?v=ID
            if (url.hostname.includes('youtube.com') && url.searchParams.has('v')) {
                const id = url.searchParams.get('v');
                return isValidVideoId(id) ? id : null;
            }
            // youtu.be/ID
            if (url.hostname === 'youtu.be') {
                const id = url.pathname.slice(1);
                return isValidVideoId(id) ? id : null;
            }
            // youtube.com/embed/ID
            if (url.hostname.includes('youtube.com') && url.pathname.startsWith('/embed/')) {
                const id = url.pathname.split('/embed/')[1];
                return isValidVideoId(id) ? id : null;
            }
        } catch (e) {
            // not a valid URL
        }
        return null;
    }

    // Reset modal UI states
    function resetModalStates() {
        videoLoader.classList.remove('show');
        videoWrapper.classList.remove('show');
        videoError.classList.remove('show');
    }

    // Show loading state
    function showLoading() {
        resetModalStates();
        videoLoader.classList.add('show');
    }

    // Show video player
    function showPlayer() {
        resetModalStates();
        videoWrapper.classList.add('show');
    }

    // Show error fallback
    function showError(videoId) {
        resetModalStates();
        videoError.classList.add('show');
        videoFallbackLink.href = `https://www.youtube.com/watch?v=${videoId}`;
    }

    function openVideoModal(rawInput, title) {
        const videoId = extractVideoId(rawInput);
        currentVideoId = videoId;

        videoTitle.textContent = title || 'Course Video';
        document.body.classList.add('modal-open');

        if (!videoId) {
            // Invalid video ID — show error immediately
            showError(rawInput || '');
            videoModal.offsetHeight;
            videoModal.classList.add('active');
            return;
        }

        // Show loading first
        showLoading();
        videoModal.offsetHeight;
        videoModal.classList.add('active');

        // Set the fallback link
        videoFallbackLink.href = `https://www.youtube.com/watch?v=${videoId}`;

        // Build embed URL with proper params
        const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

        // Listen for iframe load
        videoIframe.onload = function () {
            clearTimeout(loadTimeout);
            showPlayer();
        };

        videoIframe.onerror = function () {
            clearTimeout(loadTimeout);
            showError(videoId);
        };

        // Set iframe src
        videoIframe.src = embedUrl;

        // Timeout fallback — if iframe doesn't load in 10s, show error
        loadTimeout = setTimeout(() => {
            if (!videoWrapper.classList.contains('show')) {
                showError(videoId);
                videoIframe.src = '';
            }
        }, 10000);
    }

    function closeVideoModal() {
        videoModal.classList.remove('active');
        document.body.classList.remove('modal-open');
        clearTimeout(loadTimeout);

        // Wait for close animation, then clean up
        setTimeout(() => {
            videoIframe.onload = null;
            videoIframe.onerror = null;
            videoIframe.src = '';
            resetModalStates();
            currentVideoId = '';
        }, 450);
    }

    // Attach click events to all Watch Course buttons
    watchButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const videoId = btn.getAttribute('data-video');
            const title = btn.getAttribute('data-title');
            openVideoModal(videoId, title);
        });
    });

    videoCloseBtn.addEventListener('click', closeVideoModal);
    videoBackdrop.addEventListener('click', closeVideoModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });

    // ===== Contact Form Validation =====
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showError(field) {
        field.closest('.form-group').classList.add('error');
    }

    function clearError(field) {
        field.closest('.form-group').classList.remove('error');
    }

    // Live validation – clear error on input
    form.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', () => clearError(field));
        field.addEventListener('change', () => clearError(field));
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const name = form.querySelector('#name');
        const email = form.querySelector('#email');
        const subject = form.querySelector('#subject');
        const message = form.querySelector('#message');

        // Clear previous errors
        [name, email, subject, message].forEach(clearError);

        if (!name.value.trim()) {
            showError(name);
            isValid = false;
        }

        if (!validateEmail(email.value.trim())) {
            showError(email);
            isValid = false;
        }

        if (!subject.value) {
            showError(subject);
            isValid = false;
        }

        if (!message.value.trim()) {
            showError(message);
            isValid = false;
        }

        if (isValid) {
            successMessage.classList.remove('hidden');
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 5000);
        }
    });
});
