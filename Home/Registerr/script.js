/* script.js
   - Handles form validation, loading state, success, real-time validation,
     smooth nav clicks, and the illustration card tilt effect.
*/

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const form = document.getElementById('registrationForm');
  const createBtn = document.getElementById('createBtn');
  const successMessage = document.getElementById('successMessage');
  const illustrationCard = document.querySelector('.illustration-card');

  // Safe-guard: if form not present, don't attach handlers
  if (form) {
    form.addEventListener('submit', handleSubmit);

    // Real-time blur validations
    const fullNameEl = document.getElementById('fullName');
    const emailEl = document.getElementById('email');
    const passwordEl = document.getElementById('password');
    const confirmEl = document.getElementById('confirmPassword');

    if (fullNameEl) {
      fullNameEl.addEventListener('blur', () => {
        if (fullNameEl.value.trim() && fullNameEl.value.trim().length < 2) {
          showError('fullName', 'Full name must be at least 2 characters');
        }
      });
    }

    if (emailEl) {
      emailEl.addEventListener('blur', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailEl.value.trim() && !emailRegex.test(emailEl.value.trim())) {
          showError('email', 'Please enter a valid email address');
        }
      });
    }

    if (passwordEl) {
      passwordEl.addEventListener('blur', () => {
        if (passwordEl.value && passwordEl.value.length < 6) {
          showError('password', 'Password must be at least 6 characters');
        }
      });
    }

    if (confirmEl) {
      confirmEl.addEventListener('blur', () => {
        const password = passwordEl ? passwordEl.value : '';
        if (confirmEl.value && confirmEl.value !== password) {
          showError('confirmPassword', 'Passwords do not match');
        }
      });
    }

    // Clear errors as user types
    document.querySelectorAll('.form-group input, .form-group select').forEach((input) => {
      input.addEventListener('input', function () {
        // field name come from `name` attribute
        const name = this.name || this.id;
        if (!name) return;
        const parent = this.closest('.form-group');
        if (parent && parent.classList.contains('error')) {
          parent.classList.remove('error');
        }
        const err = document.getElementById(name + 'Error');
        if (err) {
          err.style.display = 'none';
          err.textContent = '';
        }
      });
    });
  }

  // Smooth nav behavior (safe)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        // fallback behavior for anchors that don't map to an element
        console.log('[v0] Navigation clicked:', this.getAttribute('href'));
      }
    });
  });

  // Illustration 3D tilt effect (if element exists)
  if (illustrationCard) {
    illustrationCard.addEventListener('mousemove', (e) => {
      const rect = illustrationCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 14; // smaller divisor = more tilt
      const rotateY = (centerX - x) / 14;
      illustrationCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
    });

    illustrationCard.addEventListener('mouseleave', () => {
      illustrationCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  }

  /* ---------------------------
     Functions
     --------------------------- */

  function handleSubmit(e) {
    e.preventDefault();

    clearErrors();

    // collect form values
    const formData = {
      fullName: (document.getElementById('fullName') || {}).value?.trim() || '',
      email: (document.getElementById('email') || {}).value?.trim() || '',
      password: (document.getElementById('password') || {}).value || '',
      confirmPassword: (document.getElementById('confirmPassword') || {}).value || '',
      class: (document.getElementById('class') || {}).value || '',
    };

    // validate
    let isValid = true;
    if (!formData.fullName) {
      showError('fullName', 'Full name is required');
      isValid = false;
    } else if (formData.fullName.length < 2) {
      showError('fullName', 'Full name must be at least 2 characters');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      showError('email', 'Email address is required');
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      showError('email', 'Please enter a valid email address');
      isValid = false;
    }

    if (!formData.password) {
      showError('password', 'Password is required');
      isValid = false;
    } else if (formData.password.length < 6) {
      showError('password', 'Password must be at least 6 characters');
      isValid = false;
    }

    if (!formData.confirmPassword) {
      showError('confirmPassword', 'Please confirm your password');
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      showError('confirmPassword', 'Passwords do not match');
      isValid = false;
    }

    if (!formData.class) {
      showError('class', 'Please select your class');
      isValid = false;
    }

    if (!isValid) return;

    // show loading state
    if (createBtn) {
      createBtn.classList.add('loading');
      createBtn.disabled = true;
      createBtn.textContent = 'Creating Account...';
    }

    // simulate server call
    setTimeout(() => {
      if (successMessage) successMessage.style.display = 'block';

      // reset form
      if (form) form.reset();

      // remove loading
      if (createBtn) {
        createBtn.classList.remove('loading');
        createBtn.disabled = false;
        createBtn.textContent = 'Create Account';
      }

      // hide success after 5s
      setTimeout(() => {
        if (successMessage) successMessage.style.display = 'none';
      }, 5000);

      console.log('[v0] Account created successfully:', formData);
    }, 1800);
  }

  function showError(fieldId, message) {
    try {
      const field = document.getElementById(fieldId);
      const errorEl = document.getElementById(fieldId + 'Error');
      if (field && field.parentElement) {
        const parent = field.closest('.form-group') || field.parentElement;
        parent.classList.add('error');
      }
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
      }
    } catch (err) {
      console.warn('showError failed for', fieldId, err);
    }
  }

  function clearErrors() {
    const errorElems = document.querySelectorAll('.error-message');
    errorElems.forEach(el => {
      el.style.display = 'none';
      el.textContent = '';
    });

    const formGroups = document.querySelectorAll('.form-group.error');
    formGroups.forEach(g => g.classList.remove('error'));
  }
});
