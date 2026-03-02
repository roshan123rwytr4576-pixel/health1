// REGISTER FUNCTION
function register() {

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;
    let password = document.getElementById("password").value;

    if(name === "" || mobile === "" || address === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    let user = {
        name: name,
        mobile: mobile,
        address: address,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");
    window.location.href = "index.html";
}

// LOGIN FUNCTION
function login() {

    let loginMobile = document.getElementById("loginMobile").value;
    let loginPassword = document.getElementById("loginPassword").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if(storedUser && 
       loginMobile === storedUser.mobile && 
       loginPassword === storedUser.password) {

        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";

    } else {
        alert("Invalid Login Details");
    }
}

// DASHBOARD DATA
function updateData() {

    let heartRate = Math.floor(Math.random() * (100 - 60 + 1)) + 60;
    let sleep = (Math.random() * (9 - 5) + 5).toFixed(1);
    let steps = Math.floor(Math.random() * (12000 - 3000 + 1)) + 3000;

    document.getElementById("heartRate").innerText = heartRate + " bpm";
    document.getElementById("sleep").innerText = sleep + " hrs";
    document.getElementById("steps").innerText = steps + " steps";

    let user = JSON.parse(localStorage.getItem("user"));
    if(user){
        document.getElementById("userName").innerText = user.name;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

window.onload = updateData;