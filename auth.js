import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
apiKey: "AIzaSyA5Hp8kQhF7_B69Klx8wIkqPPpw7TdJUuw",
authDomain: "ai-smart-classroom-3d30a.firebaseapp.com",
projectId: "ai-smart-classroom-3d30a",
storageBucket: "ai-smart-classroom-3d30a.firebasestorage.app",
messagingSenderId: "355209509491",
appId: "1:355209509491:web:93f699f1448d4f3008c806"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.signup = function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

createUserWithEmailAndPassword(auth,email,password)
.then(() => {
alert("Account Created Successfully");
window.location.href = "login.html";
})
.catch((error) => {
alert(error.message);
});

};

window.login = function(){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

signInWithEmailAndPassword(auth,email,password)
.then(() => {
alert("Login Successful");
window.location.href = "dashboard.html";
})
.catch((error) => {
alert(error.message);
});

};

window.logout = function(){

signOut(auth)
.then(() => {
window.location.href = "login.html";
});

};