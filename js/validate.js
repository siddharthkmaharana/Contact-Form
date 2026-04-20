/**
 * validate.js — Contact Form Client-Side Validation
 * Task 6: Create a Contact Form and Validate Inputs Using JavaScript
 *
 * Covers:
 *  - Non-empty field checks
 *  - Regex email validation
 *  - Character limit on message
 *  - Real-time field feedback
 *  - Preventing invalid form submission
 *  - Success message display
 *  - Form reset handling
 */

// ─── DOM References ───────────────────────────────────────────────────────────

const form          = document.getElementById('contactForm');
const nameInput     = document.getElementById('name');
const emailInput    = document.getElementById('email');
const messageInput  = document.getElementById('message');

const nameGroup     = document.getElementById('nameGroup');
const emailGroup    = document.getElementById('emailGroup');
const messageGroup  = document.getElementById('messageGroup');

const nameError     = document.getElementById('nameError');
const emailError    = document.getElementById('emailError');
const messageError  = document.getElementById('messageError');

const charCount     = document.getElementById('charCount');
const charWrapper   = charCount.parentElement;  // .char-count div

const successBanner = document.getElementById('successBanner');
const successClose  = document.getElementById('successClose');
const resetBtn      = document.getElementById('resetBtn');

// ─── Constants ────────────────────────────────────────────────────────────────

const MAX_MESSAGE_LENGTH = 500;

/**
 * RFC-5322-inspired email regex.
 * Checks for:  localpart @ domain . tld
 * Rejects:     missing @, double dots, no TLD, spaces, etc.
 */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

// ─── Validation Helpers ───────────────────────────────────────────────────────

/**
 * Mark a field group as valid — clears errors, adds green border cue.
 * @param {HTMLElement} group  - The .field-group wrapper
 * @param {HTMLElement} errorEl - The span that holds the error text
 */
function setValid(group, errorEl) {
  group.classList.remove('error');
  group.classList.add('valid');
  errorEl.textContent = '';
}

/**
 * Mark a field group as invalid — shows red border + error message.
 * @param {HTMLElement} group
 * @param {HTMLElement} errorEl
 * @param {string}      message - Human-readable error text
 */
function setError(group, errorEl, message) {
  group.classList.remove('valid');
  group.classList.add('error');
  errorEl.textContent = message;
}

/**
 * Reset a field group to its neutral state (no valid/error class).
 */
function resetGroup(group, errorEl) {
  group.classList.remove('valid', 'error');
  errorEl.textContent = '';
}

// ─── Individual Field Validators ──────────────────────────────────────────────

/**
 * Validate the Name field.
 * Rules: non-empty, at least 2 characters, no digits or special chars.
 * @returns {boolean}
 */
function validateName() {
  const value = nameInput.value.trim();

  if (value === '') {
    setError(nameGroup, nameError, 'Name is required.');
    return false;
  }

  if (value.length < 2) {
    setError(nameGroup, nameError, 'Name must be at least 2 characters.');
    return false;
  }

  if (!/^[a-zA-Z\s'\-]+$/.test(value)) {
    setError(nameGroup, nameError, 'Name can only contain letters, spaces, hyphens, or apostrophes.');
    return false;
  }

  setValid(nameGroup, nameError);
  return true;
}

/**
 * Validate the Email field.
 * Rules: non-empty, matches EMAIL_REGEX.
 * @returns {boolean}
 */
function validateEmail() {
  const value = emailInput.value.trim();

  if (value === '') {
    setError(emailGroup, emailError, 'Email address is required.');
    return false;
  }

  if (!EMAIL_REGEX.test(value)) {
    setError(emailGroup, emailError, 'Enter a valid email (e.g. name@example.com).');
    return false;
  }

  setValid(emailGroup, emailError);
  return true;
}

/**
 * Validate the Message field.
 * Rules: non-empty, at least 10 chars, at most MAX_MESSAGE_LENGTH chars.
 * @returns {boolean}
 */
function validateMessage() {
  const value = messageInput.value.trim();

  if (value === '') {
    setError(messageGroup, messageError, 'Message is required.');
    return false;
  }

  if (value.length < 10) {
    setError(messageGroup, messageError, 'Message must be at least 10 characters.');
    return false;
  }

  if (value.length > MAX_MESSAGE_LENGTH) {
    setError(messageGroup, messageError, `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`);
    return false;
  }

  setValid(messageGroup, messageError);
  return true;
}

// ─── Character Counter ────────────────────────────────────────────────────────

/**
 * Update the live character counter below the message textarea.
 * Turns red when the limit is exceeded.
 */
function updateCharCount() {
  const len = messageInput.value.length;
  charCount.textContent = len;
  charWrapper.classList.toggle('over', len > MAX_MESSAGE_LENGTH);
}

// ─── Event Listeners ──────────────────────────────────────────────────────────

// Validate on blur (when user leaves field) — gives real-time feedback
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
messageInput.addEventListener('blur', validateMessage);

// Also validate on input so errors clear as soon as user starts fixing them
nameInput.addEventListener('input', () => {
  if (nameGroup.classList.contains('error')) validateName();
});

emailInput.addEventListener('input', () => {
  if (emailGroup.classList.contains('error')) validateEmail();
});

messageInput.addEventListener('input', () => {
  updateCharCount();
  if (messageGroup.classList.contains('error')) validateMessage();
});

// ─── Form Submit ──────────────────────────────────────────────────────────────

/**
 * Handle form submission:
 * 1. Prevent default browser submission (event.preventDefault).
 * 2. Run all validators.
 * 3. If all pass → show success banner.
 * 4. If any fail → focus the first invalid field.
 */
form.addEventListener('submit', function (event) {
  // Always prevent actual HTTP submission for client-side-only demo
  event.preventDefault();

  // Run all validators and collect results
  const isNameValid    = validateName();
  const isEmailValid   = validateEmail();
  const isMessageValid = validateMessage();

  const allValid = isNameValid && isEmailValid && isMessageValid;

  if (allValid) {
    // Show success banner
    successBanner.classList.add('visible');

    // Scroll to top of card so user sees the banner
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Optional: reset form after success
    resetFormFields();

  } else {
    // Focus first invalid field for accessibility
    if (!isNameValid)         nameInput.focus();
    else if (!isEmailValid)   emailInput.focus();
    else if (!isMessageValid) messageInput.focus();
  }
});

// ─── Reset Handling ───────────────────────────────────────────────────────────

/**
 * Clear all field values and visual states back to neutral.
 */
function resetFormFields() {
  nameInput.value    = '';
  emailInput.value   = '';
  messageInput.value = '';

  resetGroup(nameGroup, nameError);
  resetGroup(emailGroup, emailError);
  resetGroup(messageGroup, messageError);

  charCount.textContent = '0';
  charWrapper.classList.remove('over');
}

// "Clear" button
resetBtn.addEventListener('click', function (event) {
  // The button is type="reset" so the browser clears inputs automatically,
  // but we also need to clear our custom state.
  // We use setTimeout(0) to let the browser reset happen first.
  setTimeout(() => {
    resetGroup(nameGroup, nameError);
    resetGroup(emailGroup, emailError);
    resetGroup(messageGroup, messageError);

    charCount.textContent = '0';
    charWrapper.classList.remove('over');
  }, 0);

  // Hide success banner if visible
  successBanner.classList.remove('visible');
});

// Close button on success banner
successClose.addEventListener('click', function () {
  successBanner.classList.remove('visible');
});

// ─── Edge Case: paste event ───────────────────────────────────────────────────
// Some users paste into email; re-validate after paste resolves
emailInput.addEventListener('paste', () => {
  setTimeout(validateEmail, 0);
});
