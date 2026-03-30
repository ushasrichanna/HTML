// OPEN & CLOSE MODAL
function openSignup() {
    document.getElementById("signupModal").style.display = "flex";
}

function closeSignup() {
    document.getElementById("signupModal").style.display = "none";
}

// SIGNUP LOGIC
function signupUser() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    let user = { name, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");
    closeSignup();

    // clear inputs
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
}

function openLogin(){
    document.getElementById("loginModal").style.display="flex";
}
function closeLogin(){
    document.getElementById("loginModal").style.display="none";
}
function loginUser(){
    let loginEmail=document.getElementById("loginEmail").value;
    let loginPassword=document.getElementById("loginPassword").value;
    let storedUser=JSON.parse(localStorage.getItem("user"));
    if(!storedUser){
        alert("No user found. please sign up first.");
        return;
    }
    if(loginEmail==storedUser.email&&loginPassword==storedUser.password){
        alert("login successful 🥳");
        localStorage.setItem("loggedIn","true");
        closeLogin();
    }
    else{
        alert("invalid email or password ❌");
    }
}
function handleReview(){
    let isloggedin=localStorage.getItem("loggedIn");
    if(isloggedin=="true"){
        document.getElementById("reviewModal").style.display="flex";
    }
    else{
        alert("please login before writing a review 🤗");
        openLogin();
    }
}
function closeReview(){
    document.getElementById("reviewModal").style.display="none";
}
function submitReview(){
    let business=document.getElementById("businessName").value;
    let reviewText=document.getElementById("reviewText").value;
    if(!business || !reviewText){
        alert("please fill all the fields.");
        return; //without return the remainin code runs without breaking. User leaves fields empty Alert shows ❗BUT review still submits(WRONG behavior)
    }
    let reviews=JSON.parse(localStorage.getItem("reviews"))||[];
    let newReview={
        business:business,
        review:reviewText
    }
    reviews.push(newReview);
    localStorage.setItem("reviews",JSON.stringify(reviews));
    alert("review submitted successfully.");
    document.getElementById("businessName").value=" ";
    document.getElementById("reviewText").value=" ";
    closeReview();
    showReviews();
}
function showReviews() {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    let reviewList = document.getElementById("reviewList");
    reviewList.innerHTML = "";

    reviews.forEach(function(item) {
        let div = document.createElement("div");
        div.className = "review-card";
        div.innerHTML = `
            <h4>${item.business}</h4>
            <p>${item.review}</p>
        `;
        reviewList.appendChild(div);
    });
}

// SHOW REVIEWS WHEN PAGE LOADS
window.onload = function() {
    showReviews();
};