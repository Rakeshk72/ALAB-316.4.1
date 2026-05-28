// GET FORMS


const registerForm = document.querySelector("#registration");

const loginForm = document.querySelector("#login");

const errorDisplay = document.querySelector("#errorDisplay");



// SHOW ERROR FUNCTION


function showError(message, input) {

  errorDisplay.style.display = "block";

  errorDisplay.textContent = message;

  input.focus();
}



// SHOW SUCCESS FUNCTION


function showSuccess(message) {

  errorDisplay.style.display = "block";

  errorDisplay.style.backgroundColor = "#dcfce7";

  errorDisplay.style.color = "green";

  errorDisplay.textContent = message;
}



// CLEAR MESSAGE


function clearMessage() {

  errorDisplay.style.display = "none";

  errorDisplay.textContent = "";
}

// GET USERS


function getUsers() {

  return JSON.parse(localStorage.getItem("users")) || [];
}



// SAVE USERS


function saveUsers(users) {

  localStorage.setItem("users", JSON.stringify(users));
}



// REGISTER FORM


registerForm.addEventListener("submit", function(event) {

  event.preventDefault();

  clearMessage();

  // GET VALUES
  const username = registerForm.username.value.trim();

  const email = registerForm.email.value.trim();

  const password = registerForm.password.value;

  const passwordCheck = registerForm.passwordCheck.value;

  const terms = registerForm.terms.checked;

  // LOWERCASE
  const lowerUsername = username.toLowerCase();

  const lowerEmail = email.toLowerCase();

  // GET USERS
  const users = getUsers();

  
  // USERNAME VALIDATION
  

  if (username === "") {

    return showError(
      "Username cannot be blank.",
      registerForm.username
    );
  }

  if (username.length < 4) {

    return showError(
      "Username must be at least 4 characters.",
      registerForm.username
    );
  }

  if (!/^[a-zA-Z0-9]+$/.test(username)) {

    return showError(
      "Username cannot contain spaces or special characters.",
      registerForm.username
    );
  }

  if (new Set(username).size < 2) {

    return showError(
      "Username must contain at least 2 unique characters.",
      registerForm.username
    );
  }

  // UNIQUE USERNAME
  const existingUser = users.find(function(user) {

    return user.username === lowerUsername;
  });

  if (existingUser) {

    return showError(
      "That username is already taken.",
      registerForm.username
    );
  }



  // EMAIL VALIDiTY

  if (!email.includes("@")) {

    return showError(
      "Enter a valid email.",
      registerForm.email
    );
  }

  if (lowerEmail.endsWith("@example.com")) {

    return showError(
      "example.com emails are not allowed.",
      registerForm.email
    );
  }


  
  // PASSWORD VALIDATY
  

  if (password.length < 12) {

    return showError(
      "Password must be at least 12 characters.",
      registerForm.password
    );
  }

  if (!/[A-Z]/.test(password)) {

    return showError(
      "Password needs uppercase letter.",
      registerForm.password
    );
  }

  if (!/[a-z]/.test(password)) {

    return showError(
      "Password needs lowercase letter.",
      registerForm.password
    );
  }

  if (!/[0-9]/.test(password)) {

    return showError(
      "Password needs a number.",
      registerForm.password
    );
  }

  if (!/[^a-zA-Z0-9]/.test(password)) {

    return showError(
      "Password needs special character.",
      registerForm.password
    );
  }

  if (password.toLowerCase().includes("password")) {

    return showError(
      "Password cannot contain word password.",
      registerForm.password
    );
  }

  if (password.toLowerCase().includes(lowerUsername)) {

    return showError(
      "Password cannot contain username.",
      registerForm.password
    );
  }

  if (password !== passwordCheck) {

    return showError(
      "Passwords do not match.",
      registerForm.passwordCheck
    );
  }


  
  // TERMS VALIDATY
  

  if (!terms) {

    return showError(
      "Accept terms and conditions.",
      registerForm.terms
    );
  }

  // SAVE USER
  

  users.push({

    username: lowerUsername,

    email: lowerEmail,

    password: password
  });

  saveUsers(users);

  // RESET FORM
  registerForm.reset();

  showSuccess(
    "Registration successful!"
  );

});



// LOGIN FORM


loginForm.addEventListener("submit", function(event) {

  event.preventDefault();

  clearMessage();

  // GET VALUES
  const username =
    loginForm.username.value.trim().toLowerCase();

  const password =
    loginForm.password.value;

  const persist =
    loginForm.persist.checked;

  // GET USERS
  const users = getUsers();

  // USERNAME EMPTY
  if (username === "") {

    return showError(
      "Username cannot be blank.",
      loginForm.username
    );
  }

  // FIND USER
  const foundUser = users.find(function(user) {

    return user.username === username;
  });

  // USER NOT FOUND
  if (!foundUser) {

    return showError(
      "Username does not exist.",
      loginForm.username
    );
  }

  // PASSWORD EMPTY
  if (password === "") {

    return showError(
      "Password cannot be blank.",
      loginForm.password
    );
  }

  // PASSWORD WRONG
  if (password !== foundUser.password) {

    return showError(
      "Incorrect password.",
      loginForm.password
    );
  }

  // RESET FORM
  loginForm.reset();

  // SUCCESS
  if (persist) {

    showSuccess(
      "Login successful! Keep me logged in enabled."
    );

  } else {

    showSuccess(
      "Login successful!"
    );
  }

});