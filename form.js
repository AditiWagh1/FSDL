// --- DOM & VALIDATION LOGIC ---

// Helper to show/hide errors
function setError(id, message) {
    const errorSpan = document.getElementById(id + "-err");
    const inputField = document.getElementById(id);
    
    if (message) {
        errorSpan.innerHTML = message;
        inputField.style.borderColor = "#e74c3c";
    } else {
        errorSpan.innerHTML = "";
        inputField.style.borderColor = "#2ecc71";
    }
}

// 1. Username Validation (Real-time)
document.getElementById('username').addEventListener('input', function() {
    const val = this.value.trim();
    if (val.length < 3) {
        setError('username', "Minimum 3 characters required.");
    } else {
        setError('username', "");
    }
});

// 2. Email Validation (Regex as requested)
document.getElementById('email').addEventListener('input', function() {
    const emailRegex = /^[a-zA-Z]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
    if (!emailRegex.test(this.value.trim())) {
        setError('email', "Format: letters@abc.com");
    } else {
        setError('email', "");
    }
});

// 3. Age Validation
document.getElementById('age').addEventListener('input', function() {
    const age = parseInt(this.value);
    if (isNaN(age) || age < 5 || age > 100) {
        setError('age', "Age must be between 5 - 100.");
    } else {
        setError('age', "");
    }
});

// 4. Phone Validation (10 Digits Numeric)
document.getElementById('phone').addEventListener('input', function() {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(this.value.trim())) {
        setError('phone', "Must be exactly 10 digits.");
    } else {
        setError('phone', "");
    }
});

// 5. Password & Confirm Logic
const passField = document.getElementById('password');
const confirmField = document.getElementById('confirmPassword');

function validatePasswords() {
    const pass = passField.value;
    const confirm = confirmField.value;
    const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[&@$#])[A-Za-z\d&@$#]{7,}$/;

    if (!passRegex.test(pass)) {
        setError('password', "7+ chars, 1 Cap, 1 Digit, 1 Special (&@$#)");
    } else {
        setError('password', "");
    }

    if (confirm && pass !== confirm) {
        setError('confirm', "Passwords do not match.");
    } else {
        setError('confirm', "");
    }
}

passField.addEventListener('input', validatePasswords);
confirmField.addEventListener('input', validatePasswords);

// --- jQuery & DOM Manipulation Operations ---

$(document).ready(function() {
    // A. Change button text using jQuery
    $("#submitBtn").on("mouseenter", function() {
        $(this).text("Click to Register");
    }).on("mouseleave", function() {
        $(this).text("Register");
    });

    // B. Set background-image using jQuery
    $("body").css("background-image", "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)");

    // C. Access form data using jQuery on Submit
    $("#registrationForm").on("submit", function(e) {
        e.preventDefault();
        
        const userData = $("#username").val(); // Accessing via jQuery
        
        // D. Change Image source after clicking
        $("#profile-img").attr("src", "https://via.placeholder.com/100/2ecc71/ffffff?text=Done");
        
        // E. Add a text node and attach it to parent (Success Message)
        const successMsg = document.createElement("p");
        const textNode = document.createTextNode("Success! Welcome, " + userData);
        successMsg.appendChild(textNode);
        successMsg.style.color = "green";
        document.getElementById("dynamic-area").appendChild(successMsg);
        
        // F. Add attribute using jQuery
        $("#submitBtn").attr("disabled", "true");
        
        // G. Delete a node (Remove the title after success)
        const title = document.getElementById("main-title");
        if(title) title.parentNode.removeChild(title);
    });
});