// This page uses the existing same-origin session. It has no jobs or document API.
const heading = document.querySelector('#heading');
const statusMessage = document.querySelector('#status');
const form = document.querySelector('#signin');
const fields = form.querySelector('fieldset');
const password = document.querySelector('#password');
const signout = document.querySelector('#signout');
let expiry;
let requestNumber = 0;
let busy = false;

function showSignedOut(message) {
  clearTimeout(expiry);
  heading.textContent = 'Document Assurance sign-in';
  statusMessage.textContent = message;
  form.hidden = false;
  fields.disabled = false;
  signout.hidden = true;
}

function showSession(result) {
  form.hidden = true;
  fields.disabled = true;
  signout.hidden = false;
  heading.textContent = 'Pro workspace not available yet';
  statusMessage.textContent = 'You are signed in. You can sign out here.';
  clearTimeout(expiry);
  expiry = setTimeout(() => showSignedOut('Your session has expired. Please sign in again.'), result.expires_in * 1000);
}

async function auth(action, body) {
  return fetch('/da/auth/' + action, {
    method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'error',
    headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body),
  });
}

async function checkSession() {
  if (busy) return;
  const current = ++requestNumber;
  form.hidden = true;
  signout.hidden = true;
  heading.textContent = 'Document Assurance sign-in';
  statusMessage.textContent = 'Checking your session…';
  try {
    const response = await auth('session', {});
    const result = await response.json();
    if (current !== requestNumber) return;
    if (response.ok && result.signed_in === true && result.expires_in > 0) showSession(result);
    else showSignedOut(response.status === 401 ? 'Sign in with your invited account.' : 'Session verification is unavailable. Please try again.');
  } catch {
    if (current === requestNumber) showSignedOut('Session verification is unavailable. Please try again.');
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy) return;
  busy = true;
  ++requestNumber;
  fields.disabled = true;
  try {
    const response = await auth('password', {email: document.querySelector('#email').value, password: password.value});
    const result = await response.json();
    if (response.ok && result.signed_in === true && result.expires_in > 0) showSession(result);
    else showSignedOut('Sign-in could not be completed. Check your details or use account sign-in.');
  } catch {
    showSignedOut('Sign-in is unavailable. Please try again.');
  } finally {
    password.value = '';
    busy = false;
  }
});

signout.addEventListener('click', async () => {
  if (busy) return;
  busy = true;
  ++requestNumber;
  signout.disabled = true;
  try {
    const response = await auth('logout', {});
    const result = await response.json();
    if (response.ok && result.signed_in === false) showSignedOut('You have signed out.');
    else statusMessage.textContent = 'Sign-out could not be confirmed. Please try again.';
  } catch {
    statusMessage.textContent = 'Sign-out could not be confirmed. Please try again.';
  } finally {
    busy = false;
    signout.disabled = false;
  }
});
window.addEventListener('pageshow', e => { if (e.persisted) checkSession(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkSession(); });
checkSession();
