// ===== Variables =====
let icon = document.getElementById('icon')   // Dark/Light mode toggle icon

// ===== Functions =====
function toggleMode() {
  let area = document.body
  // Toggle dark-mode class
  area.classList.toggle('dark-mode')
  
  // Change icon depending on mode
  if (area.classList.contains("dark-mode")) {
    icon.src = "img/sun.png"
  } else {
    icon.src = "img/moon.png"
  }
}

// ===== Event Listeners =====
// Toggle dark/light mode on icon click
icon.addEventListener('click', () => {
  toggleMode()
})

