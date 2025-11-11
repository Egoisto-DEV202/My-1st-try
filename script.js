function showError(spanId, message) {
  document.getElementById(spanId).textContent = message;
}
function clearError(spanId) {
  document.getElementById(spanId).textContent = "";
}
function isEmpty(value) {
  return !value || !value.trim();
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateLogin() {
  const u = document.getElementById('username');
  const e = document.getElementById('email');
  const p = document.getElementById('password');

  let ok = true;
  let firstInvalid = null;

  if (isEmpty(u.value)) {
    showError('userErr', 'Username is required');
    ok = false; firstInvalid = firstInvalid || u;
  } else {
    clearError('userErr');
  }

  if (isEmpty(e.value)) {
    showError('emailErr', 'Email is required');
    ok = false; firstInvalid = firstInvalid || e;
  } else if (!EMAIL_RE.test(e.value.trim())) {
    showError('emailErr', 'Please enter a valid email');
    ok = false; firstInvalid = firstInvalid || e;
  } else {
    clearError('emailErr');
  }

  if (isEmpty(p.value)) {
    showError('passErr', 'Password is required');
    ok = false; firstInvalid = firstInvalid || p;
  } else {
    clearError('passErr');
  }

  if (!ok && firstInvalid) firstInvalid.focus();
  return ok;
}

['username','email','password'].forEach(id => {
  const el = document.getElementById(id);
  const spanId = id === 'username' ? 'userErr' : id === 'email' ? 'emailErr' : 'passErr';
  el.addEventListener('input', () => clearError(spanId));
});