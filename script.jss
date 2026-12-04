// Select HTML elements
const button = document.getElementById('action-btn');
const statusText = document.getElementById('status-text');

let clickCount = 0;

// Add a click event listener
button.addEventListener('click', () => {
  clickCount++;
  
  // Update button text
  button.textContent = `Clicked (${clickCount})`;
  
  // Update paragraph text
  statusText.textContent = 'JavaScript is connected and working!';
  statusText.style.color = '#16a34a';
});
