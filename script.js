let email = document.querySelector("#email");
let form = document.querySelector("#loginForm");
let password = document.querySelector("#password");

form.addEventListener('submit', function(dets){
    dets.preventDefault();

    document.querySelector("#emailError").textContent = " ";
    document.querySelector("#passwordError").textContent = " ";

    let isValid = true;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);

    if(!emailans){
        document.querySelector("#emailError").textContent = "Email is incorrect";
        document.querySelector("#emailError").style.display = "initial";
        isValid = false;
    }
    if(!passwordans){
        document.querySelector("#passwordError").textContent = "Password is incorrect";
        document.querySelector("#passwordError").style.display = "initial";
        isValid = false;
    }
    if(isValid){
        document.querySelector("#successMessage").textContent = "Everything is correct";
    }
});

