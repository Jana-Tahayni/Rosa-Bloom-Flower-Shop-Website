// Get the buttons and container element
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container1 = document.getElementById('container1');

// When "Sign Up" is clicked, add a class to show the Sign Up panel
signUpButton.addEventListener('click', () => {
  container1.classList.add("right-panel-active");
});

// When "Sign In" is clicked, remove the class to show the Sign In panel
signInButton.addEventListener('click', () => {
  container1.classList.remove("right-panel-active");
});
