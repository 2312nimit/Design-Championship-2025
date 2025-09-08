const scrollBar = document.getElementById('scrollBar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollBar.style.width = scrollPercent + '%';
});


const navbar = document.getElementById('navbar');
const navbarInner = document.getElementById('navbar-inner');

function handleNavbarScroll() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.remove('w-full', 'rounded-b-2xl');
      navbar.classList.add('w-auto', 'rounded-full', 'top-6', 'left-1/2', 'shadow-2xl');
      navbar.style.transform = 'translateX(-50%)';

      navbarInner.classList.remove('max-w-4xl', 'px-8', 'py-4');
      navbarInner.classList.add('max-w-none', 'px-6', 'py-2');
      navbarInner.style.minWidth = '340px';
    } else {
      navbar.classList.add('w-full', 'rounded-b-2xl');
      navbar.classList.remove('w-auto', 'rounded-full', 'top-6', 'left-1/2', 'shadow-2xl');
      navbar.style.transform = '';

      navbarInner.classList.add('max-w-4xl', 'px-8', 'py-4');
      navbarInner.classList.remove('max-w-none', 'px-6', 'py-2');
      navbarInner.style.minWidth = '';
    }
  });
}

handleNavbarScroll();




// Typed.js initialization for changing text effect
if (document.getElementById('changingText')) {
  let typed = new Typed('#changingText', {
    strings: ['Innovative', 'Creative', 'Impactful', 'Sustainable', 'Revolutionary'],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
  });
}



// Like button functionality
document.addEventListener('DOMContentLoaded', () => {
  const likeButtons = document.querySelectorAll('button:has(.fa-heart), button:has(i.fa-heart)');
  if (likeButtons.length > 0) {
    likeButtons.forEach(button => {
      button.addEventListener('click', function() {
        const heartIcon = this.querySelector('.fa-heart');
        const likeCountText = this.textContent.trim();
        const likeCount = parseInt(likeCountText.match(/\d+/)[0]);
        
        if (heartIcon.classList.contains('far')) { // Not liked yet
          heartIcon.classList.remove('far');
          heartIcon.classList.add('fas');
          heartIcon.style.color = '#e53e3e'; // Red color
          this.innerHTML = `<i class="fas fa-heart mr-1" style="color: #e53e3e;"></i> ${likeCount + 1}`;
        } else { // Already liked
          heartIcon.classList.remove('fas');
          heartIcon.classList.add('far');
          heartIcon.style.color = ''; // Reset color
          this.innerHTML = `<i class="far fa-heart mr-1"></i> ${likeCount - 1}`;
        }
      });
    });
  }
}); 

// Comment button functionality
document.addEventListener('DOMContentLoaded', () => {
  const commentButtons = document.querySelectorAll('button:has(.fa-comment), button:has(i.fa-comment)');
  if (commentButtons.length > 0) {
    commentButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Create comment form if it doesn't exist
        const ideaCard = this.closest('.idea-card');
        let commentForm = ideaCard.querySelector('.comment-form');
        
        if (!commentForm) {
          // Create new comment form
          commentForm = document.createElement('div');
          commentForm.className = 'comment-form mt-4 border-t pt-4';
          commentForm.innerHTML = `
            <form class="flex flex-col space-y-2">
              <textarea class="w-full border rounded-lg p-2 text-sm" rows="2" placeholder="Add your comment..."></textarea>
              <div class="flex justify-between items-center">
                <button type="button" class="cancel-comment text-gray-500 text-sm">Cancel</button>
                <button type="submit" class="bg-indigo-600 text-white px-4 py-1 rounded-lg text-sm">Post</button>
              </div>
            </form>
          `;
          
          // Insert after the buttons container
          const buttonsContainer = this.closest('.flex.justify-between');
          buttonsContainer.parentNode.insertBefore(commentForm, buttonsContainer.nextSibling);
          
          // Add event listeners to the new form
          const cancelButton = commentForm.querySelector('.cancel-comment');
          cancelButton.addEventListener('click', () => {
            commentForm.remove();
          });
          
          const form = commentForm.querySelector('form');
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const textarea = form.querySelector('textarea');
            const commentText = textarea.value.trim();
            
            if (commentText) {
              // Create new comment
              const newComment = document.createElement('div');
              newComment.className = 'comment mt-2 bg-gray-50 p-3 rounded-lg';
              newComment.innerHTML = `
                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-800 font-bold text-xs">ME</div>
                  </div>
                  <div class="ml-2 flex-1">
                    <p class="text-sm font-medium">You</p>
                    <p class="text-sm text-gray-600">${commentText}</p>
                  </div>
                </div>
              `;
              
              // Insert the comment before the form
              commentForm.parentNode.insertBefore(newComment, commentForm);
              
              // Update comment count
              const commentCountText = this.textContent.trim();
              const commentCount = parseInt(commentCountText.match(/\d+/)[0]);
              const newCount = commentCount + 1;
              this.innerHTML = `<i class="far fa-comment mr-1"></i> ${newCount}`;
              
              // Clear and remove the form
              textarea.value = '';
              commentForm.remove();
            }
          });
        } else {
          // Toggle comment form visibility
          commentForm.remove();
        }
      });
    });
  }
});


// Form validation for idea submission
const ideaForm = document.getElementById('idea-submission-form');
if (ideaForm) {
  ideaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const requiredFields = ideaForm.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add('border-red-500');
      } else {
        field.classList.remove('border-red-500');
      }
    });
    
    if (isValid) {
      // Show success message
      const successMessage = document.getElementById('submission-success');
      if (successMessage) {
        successMessage.classList.remove('hidden');
        ideaForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          successMessage.classList.add('hidden');
        }, 5000);
      }
    }
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100, // Offset for navbar
        behavior: 'smooth'
      });
    }
  });
});

