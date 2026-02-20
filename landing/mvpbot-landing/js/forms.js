export function initForms() {
  // Init MicroModal
  if (window.MicroModal) {
    window.MicroModal.init({
      onShow: modal => console.log(`${modal.id} is shown`), 
      onClose: modal => console.log(`${modal.id} is hidden`),
      disableScroll: true,
      disableFocus: false,
      awaitOpenAnimation: true,
      awaitCloseAnimation: true,
      debugMode: false 
    });
  }

  const form = document.getElementById('lead-form');
  const successMsg = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // **To change the endpoint, swap the URL below.** 
      // For example, Formspree: 'https://formspree.io/f/YOUR_ENDPOINT'
      const endpoint = 'https://jsonplaceholder.typicode.com/posts'; // Mock endpoint

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Optional: loading state
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Отправка...';
      btn.disabled = true;

      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => {
        if (response.ok) {
          form.style.display = 'none';
          if(successMsg) successMsg.classList.remove('hidden');
        } else {
          alert('Произошла ошибка при отправке заявки.');
        }
      })
      .catch(error => {
        console.error('Error submitting form', error);
        alert('Ошибка соединения.');
      })
      .finally(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        // Optionally reset form if user closes modal
        // form.reset();
      });
    });
  }
}
