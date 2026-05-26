import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-auth.js";

// Firebase config
    
  const firebaseConfig = {
  apiKey: "AIzaSyCq2Gp3OgOP8p63bhjeo8Uomh51WoUDa0w",
  authDomain: "vtrack-046.firebaseapp.com",
  projectId: "vtrack-046",
  storageBucket: "vtrack-046.firebasestorage.app",
  messagingSenderId: "63700293959",
  appId: "1:63700293959:web:5996c95c3fcd0220651462",
  measurementId: "G-KRKWGHBP01"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// DOM references
const submitButton = document.getElementById("submit");
const signupButton = document.getElementById("sign-up");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const main = document.getElementById("main");
const createacct = document.getElementById("create-acct");

const signupEmailIn = document.getElementById("email-signup");
const confirmSignupEmailIn = document.getElementById("confirm-email-signup");
const signupPasswordIn = document.getElementById("password-signup");
const confirmSignUpPasswordIn = document.getElementById("confirm-password-signup");
const createacctbtn = document.getElementById("create-acct-btn");
const returnBtn = document.getElementById("return-btn");

let email, password, signupEmail, signupPassword, confirmSignupEmail, confirmSignUpPassword;

// ✅ Replace all alerts with UI alerts
function showAlert(message, type = "success") {
  const alertBox = document.getElementById("alert-box");
  alertBox.innerText = message;

  if (type === "success") {
    alertBox.className = "fixed top-24 right-6 z-50 px-4 py-3 rounded-lg text-white shadow-lg bg-green-600";
  } else if (type === "error") {
    alertBox.className = "fixed top-24 right-6 z-50 px-4 py-3 rounded-lg text-white shadow-lg bg-red-600";
  }

  alertBox.classList.remove("hidden");

  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 3000);
}

// ✅ Create Account
createacctbtn.addEventListener("click", function () {
  let isVerified = true;

  signupEmail = signupEmailIn.value.trim();
  confirmSignupEmail = confirmSignupEmailIn.value.trim();
  signupPassword = signupPasswordIn.value.trim();
  confirmSignUpPassword = confirmSignUpPasswordIn.value.trim();

  if (!signupEmail || !confirmSignupEmail || !signupPassword || !confirmSignUpPassword) {
    showAlert("All fields are required", "error");
    isVerified = false;
  }

  if (signupEmail !== confirmSignupEmail) {
    showAlert("Email fields do not match", "error");
    isVerified = false;
  }

  if (signupPassword !== confirmSignUpPassword) {
    showAlert("Password fields do not match", "error");
    isVerified = false;
  }

  if (isVerified) {
    createUserWithEmailAndPassword(auth, signupEmail, signupPassword)
      .then((userCredential) => {
        const user = userCredential.user;
        showAlert("Account created successfully!", "success");
        setTimeout(() => {
          window.location.assign("login.html");
        }, 1500);
      })
      .catch((error) => {
        showAlert("An error occurred. Try again.", "error");
      });
  }
});

// ✅ Login
submitButton.addEventListener("click", function (e) {
  e.preventDefault();

  email = emailInput.value.trim();
  password = passwordInput.value.trim();

  if (!email || !password) {
    showAlert("Please enter both email and password", "error");
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      showAlert("Login successful!", "success");
      setTimeout(() => {
        window.location.assign("data.html");
      }, 1500);
    })
    .catch((error) => {
      showAlert("Please check your email and password", "error");
    });
});

// Toggle to Register Form
signupButton.addEventListener("click", function () {
  main.style.display = "none";
  createacct.style.display = "block";
});

// Toggle back to Login
returnBtn.addEventListener("click", function () {
  main.style.display = "block";
  createacct.style.display = "none";
});
