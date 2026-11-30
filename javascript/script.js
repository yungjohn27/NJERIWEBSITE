/* Mama Njeri's Kitchen - reservation form validation and submission */
(function () {
  'use strict';

  var form = document.getElementById('reservation-form');
  if (!form) return;

  var statusBox = document.getElementById('form-status');
  var submitBtn = document.getElementById('submit-btn');
  var fields = ['name', 'email', 'phone', 'date', 'guests', 'meal', 'requests'];

  // Earliest selectable date is today (local time).
  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  form.elements.date.min = todayISO();

  // Each rule returns an error message, or '' when the value is valid.
  var rules = {
    name: function (v) {
      v = v.trim();
      if (!v) return 'Please enter your full name.';
      if (v.length < 2 || v.length > 100) return 'Name must be between 2 and 100 characters.';
      if (!/^[A-Za-z][A-Za-z\s'.\-]*$/.test(v)) return 'Name may only contain letters, spaces, apostrophes and hyphens.';
      return '';
    },
    email: function (v) {
      v = v.trim();
      if (!v) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email, e.g. name@example.com.';
      return '';
    },
    phone: function (v) {
      var digits = v.replace(/[\s\-()]/g, '');
      if (!digits) return 'Please enter your telephone number.';
      if (!/^(?:\+254|254|0)[17]\d{8}$/.test(digits)) return 'Enter a valid Kenyan number, e.g. 0712 345 678 or +254 712 345 678.';
      return '';
    },
    date: function (v) {
      if (!v) return 'Please choose a reservation date.';
      if (v < todayISO()) return 'The reservation date cannot be in the past.';
      return '';
    },
    guests: function (v) {
      if (v === '') return 'Please enter the number of guests.';
      var n = Number(v);
      if (!Number.isInteger(n) || n < 1 || n > 30) return 'Guests must be a whole number from 1 to 30.';
      return '';
    },
    meal: function () { return ''; },
    requests: function (v) {
      return v.length > 500 ? 'Special requests must be 500 characters or fewer.' : '';
    }
  };

  function setError(name, message) {
    var input = form.elements[name];
    var out = document.getElementById(name + '-error');
    if (out) out.textContent = message;
    input.classList.toggle('invalid', !!message);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (out) input.setAttribute('aria-describedby', out.id);
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function validateField(name) {
    var message = rules[name](form.elements[name].value);
    setError(name, message);
    return !message;
  }

  function validateAll() {
    var firstInvalid = null;
    fields.forEach(function (name) {
      if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
    });
    return firstInvalid;
  }

  function showStatus(type, message) {
    statusBox.textContent = message;
    statusBox.className = 'form-status show ' + type;
    statusBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Live feedback: validate when leaving a field, clear the error as the user fixes it.
  fields.forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { validateField(name); });
    input.addEventListener('input', function () {
      if (input.classList.contains('invalid')) validateField(name);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    statusBox.className = 'form-status';

    var firstInvalid = validateAll();
    if (firstInvalid) {
      firstInvalid.focus();
      showStatus('fail', 'Please correct the highlighted fields and try again.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'X-Requested-With': 'XMLHttpRequest' }
    })
      .then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, data: data }; });
      })
      .then(function (result) {
        if (result.ok && result.data.success) {
          form.reset();
          form.elements.guests.value = 2;
          fields.forEach(function (name) { setError(name, ''); });
          showStatus('success', result.data.message);
        } else {
          var errors = result.data.errors || {};
          Object.keys(errors).forEach(function (name) {
            if (form.elements[name]) setError(name, errors[name]);
          });
          showStatus('fail', result.data.message || 'Your reservation could not be saved. Please try again.');
        }
      })
      .catch(function () {
        showStatus('fail', 'Could not reach the server. Make sure Apache and MySQL are running in XAMPP, then try again.');
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Reservation';
      });
  });

  // Message shown after a non-JavaScript form submission redirects back to the page.
  var params = new URLSearchParams(window.location.search);
  if (params.get('reservation') === 'success') {
    showStatus('success', 'Thank you! Your reservation request has been received. We will contact you to confirm.');
  } else if (params.get('reservation') === 'error') {
    showStatus('fail', 'Your reservation could not be saved. Please check your details and try again.');
  }
})();
