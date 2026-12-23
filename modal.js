/**
 * modal.js - Modal functionality for the portfolio website
 */

// Get modal elements
const modal = document.getElementById('mediaModal');
const modalImage = document.getElementById('modalImage');
const modalVideo = document.getElementById('modalVideo');
const modalVideoSource = document.getElementById('modalVideoSource');
const prevButton = document.getElementById('prevMedia');
const nextButton = document.getElementById('nextMedia');
const mediaCounter = document.getElementById('mediaCounter');

// Current media state
let currentMedia = {
    src: '',
    type: ''
};

// Media items grouped per project (populated by main.js from the gallery markup);
// prev/next cycle inside the group of the opened item, never into another project
let mediaGroups = [];
let allMediaItems = [];

// Current media index
let currentMediaIndex = 0;

// Element that had focus before the viewer opened (focus returns there on close)
let lastFocus = null;
const closeButton = modal.querySelector('.modal-close-btn');

// Initialize modal
function initModal() {
    prevButton.addEventListener('click', prevMedia);
    nextButton.addEventListener('click', nextMedia);
    document.addEventListener('keydown', handleKeyPress);
}

// Open modal with media
function openModal(src, type) {
    // Update current media
    currentMedia = { src, type };

    // Find the project group and index of this item
    const isCurrent = item => item.src === src && item.type === type;
    const group = mediaGroups.find(items => items.some(isCurrent));
    if (group) allMediaItems = group;
    currentMediaIndex = allMediaItems.findIndex(isCurrent);

    // Show modal; on first open, make the page behind it inert and move focus into it
    const opening = modal.getAttribute('aria-hidden') === 'true';
    if (opening) {
        lastFocus = document.activeElement;
        modal.setAttribute('aria-hidden', 'false');
        setPageInert(true);
    }
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('visible');
        if (opening) closeButton.focus();
    }, 10);

    // Load media
    if (type === 'image') {
        modalVideo.pause();
        const galleryImage = document.querySelector('.gallery-tile img[src="' + src + '"]');
        modalImage.alt = galleryImage ? galleryImage.alt : '';
        modalImage.src = src;
        modalImage.classList.remove('hidden');
        modalVideo.classList.add('hidden');
    } else if (type === 'video') {
        modalVideo.pause(); // pause just in case
        modalVideoSource.src = src;
        modalVideo.load(); // load new source
        modalVideo.classList.remove('hidden');
        modalImage.classList.add('hidden');

        // Ensure it plays after source is loaded
        modalVideo.oncanplay = () => {
            const playing = modalVideo.play();
            if (playing) playing.catch(() => {});
        };
    }

    // Update navigation buttons
    updateNavigationButtons();
}

// Close modal
function closeModal() {
    modal.classList.remove('visible');
    modal.setAttribute('aria-hidden', 'true');
    setPageInert(false);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
    setTimeout(() => {
        modal.style.display = 'none';
        // Pause video if playing
        if (modalVideo) {
            modalVideo.pause();
        }
    }, 300);
}

// Navigate to previous media
function prevMedia() {
    if (allMediaItems.length > 0) {
        currentMediaIndex = (currentMediaIndex - 1 + allMediaItems.length) % allMediaItems.length;
        const item = allMediaItems[currentMediaIndex];
        openModal(item.src, item.type);
    }
}

// Navigate to next media
function nextMedia() {
    if (allMediaItems.length > 0) {
        currentMediaIndex = (currentMediaIndex + 1) % allMediaItems.length;
        const item = allMediaItems[currentMediaIndex];
        openModal(item.src, item.type);
    }
}

// Handle keyboard navigation
function handleKeyPress(event) {
    if (modal.classList.contains('visible')) {
        switch (event.key) {
            case 'Escape':
                closeModal();
                break;
            case 'ArrowLeft':
                prevMedia();
                break;
            case 'ArrowRight':
                nextMedia();
                break;
            case 'Tab':
                trapFocus(event);
                break;
        }
    }
}

// Everything outside the viewer ignores focus and clicks while it is open
function setPageInert(on) {
    for (const el of document.body.children) {
        if (el !== modal) el.inert = on;
    }
}

// Keep Tab / Shift+Tab cycling inside the viewer
function trapFocus(event) {
    const focusable = [...modal.querySelectorAll('button, video[controls]')]
        .filter(el => el.getClientRects().length && !el.classList.contains('hidden'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        last.focus();
        event.preventDefault();
    } else if (!event.shiftKey && document.activeElement === last) {
        first.focus();
        event.preventDefault();
    } else if (!modal.contains(document.activeElement)) {
        first.focus();
        event.preventDefault();
    }
}

// Update navigation buttons visibility
function updateNavigationButtons() {
    const hasMultipleItems = allMediaItems.length > 1;
    prevButton.style.display = hasMultipleItems ? 'block' : 'none';
    nextButton.style.display = hasMultipleItems ? 'block' : 'none';
    mediaCounter.style.display = hasMultipleItems ? 'block' : 'none';
    mediaCounter.textContent = (currentMediaIndex + 1) + ' / ' + allMediaItems.length;
}

// Populate per-project media groups
function setMediaGroups(groups) {
    mediaGroups = groups || [];
    allMediaItems = [];
}

// Initialize modal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initModal();

    // Export the media groups setter to window for main.js
    window.setMediaGroups = setMediaGroups;
});
