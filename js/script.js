// JSON نمونه آموزش فایل 
// fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json()).then(data => console.log(data));

const lightBtn = document.getElementById('lightMode');
const darkBtn = document.getElementById('darkMode');

lightBtn.addEventListener('click', () => {
    document.body.dataset.bsTheme = 'light';
});

darkBtn.addEventListener('click', () => {
    document.body.dataset.bsTheme = 'dark';
});

  (function () {
    'use strict';

    const form = document.getElementById('contactForm');
    const alertArea = document.getElementById('alertArea');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      // ساخت alert بوت‌استرپ
      const alertId = 'contactSuccessAlert';
      const alertHtml = `
        <div id="${alertId}" class="alert alert-success alert-dismissible fade show" role="alert">
          <strong>Message sent!</strong> Thank you, I will contact you soon.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
      alertArea.innerHTML = alertHtml;

      // ریست فرم
      form.reset();
      form.classList.remove('was-validated');

      // اسکرول به alert
      document.getElementById(alertId).scrollIntoView({ behavior: 'smooth', block: 'center' });

      // اتوماتیک بستن alert بعد 6 ثانیه
      setTimeout(() => {
        const bsAlertEl = document.getElementById(alertId);
        if (bsAlertEl) {
          const alertObj = bootstrap.Alert.getOrCreateInstance(bsAlertEl);
          alertObj.close();
        }
      }, 6000);
    }, false);
  })();