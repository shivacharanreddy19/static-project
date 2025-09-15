function showOffers() {
  alert("Our best offers will be displayed here!");
}

// Example: You can change the background image with JavaScript
function changeBackgroundImage(url) {
  document.querySelector('header').style.backgroundImage = `url('${url}')`;
}

// Uncomment and use like: changeBackgroundImage('your-new-image-url.jpg');
// ...existing code...
window.addEventListener('DOMContentLoaded', function() {
  const title = document.getElementById('main-title');
  title.style.opacity = '1';
  title.style.transform = 'translateY(0)';
});
// ...existing code...