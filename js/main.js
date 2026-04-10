document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('.content-section');
    const ideaCards = document.querySelectorAll('.idea-card');
    const modal = document.getElementById('project-detail-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const closeModal = document.querySelector('.close-button');
    const saveCommentBtn = document.getElementById('save-comment-btn');
    const commentTextarea = document.getElementById('comment-textarea');

    // Function to switch between main sections
    function showSection(targetId) {
        sections.forEach(section => {
            if (section.id === targetId) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Navigation link click handler
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });

    // Show the first section by default
    if (sections.length > 0) {
        showSection(sections[0].id);
    }
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }


    // Modal functionality
    ideaCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.dataset.title;
            const description = this.dataset.description;
            
            modalTitle.textContent = title;
            modalDescription.innerHTML = description; // Use innerHTML to render potential HTML in description
            commentTextarea.value = localStorage.getItem(`comment_${title}`) || ''; // Load saved comment
            modal.style.display = 'block';
        });
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });

    // Save comment
    saveCommentBtn.addEventListener('click', () => {
        const title = modalTitle.textContent;
        const comment = commentTextarea.value;
        localStorage.setItem(`comment_${title}`, comment);
        alert('Comentário salvo com sucesso!');
    });
});
