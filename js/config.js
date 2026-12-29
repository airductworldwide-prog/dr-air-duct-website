/*
  Where quote requests are sent.

  Paste ONE web address between the quotes below:
  - GoHighLevel: the URL of an "Inbound Webhook" trigger in a GHL workflow.
  - Google Sheets: the "Web app" URL of the Google Apps Script in HOW-TO-EDIT.md.

  While it's empty, the form works on the page but sends nothing
  (the request is printed in the browser console so you can test it).
*/
window.DR_CONFIG = {
  formEndpoint: "https://script.google.com/macros/s/AKfycbxWEIlk2ZGkt4Q7Jbbkgs6Sfhd_RDOFiiZlHgd056bDY1AGgWjWceFvaHVx-ragWPYb/exec",
  // Sends the customer a confirmation email from airductworldwide@gmail.com
  // (script: google-apps-script-customer-email.js). Empty = no customer email.
  confirmEndpoint: "https://script.google.com/macros/s/AKfycbzv9Ci_mYWQIljb6MCqMj3x-7AKTyI7HX8t2fi9noC0Zd3_SOCDynCA-jRNWRewArk-/exec",
};

// Called by both forms, only after the request is saved. Never delays or breaks the form.
window.DR_CONFIRM = (data) => {
  const url = window.DR_CONFIG.confirmEndpoint;
  if (!url || !data.email) return;
  const { name, email, services, property, timing } = data;
  fetch(url, { method: "POST", mode: "no-cors", keepalive: true, body: new URLSearchParams({ name, email, services, property, timing }) }).catch(() => {});
};
