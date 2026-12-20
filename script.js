// ==========================================================================
// SHAYNA KULSUM - PORTFOLIO INTERACTION LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // Copy Email Functionality
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('portfolioToast');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    setTimeout(() => {
      toast.classList.remove('visible');
    }, 3200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.getAttribute('data-email') || 'shaynakulsum1004@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('✨ Email copied to clipboard: ' + email);
      }).catch(() => {
        showToast('Email: ' + email);
      });
    });
  }

});

// Contact Form Handler
function handleContact(event) {
  event.preventDefault();
  const name = document.getElementById('cName').value;
  const feedback = document.getElementById('cFeedback');

  feedback.textContent = `✦ Thank you, ${name}! Your message has been received. I'll get back to you shortly.`;
  feedback.classList.add('active');

  event.target.reset();

  setTimeout(() => {
    feedback.textContent = '';
    feedback.classList.remove('active');
  }, 6000);
}
