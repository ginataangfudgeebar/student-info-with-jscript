// 1. Select the form element
const form = document.getElementById('registrationForm');
const successBox = document.getElementById('success-box');

// 2. Add an event listener for the 'submit' event
form.addEventListener('submit', function(event) {
    // Prevent the default form submission (prevents page reload)
    event.preventDefault();
    
    // Run the validation function
    if (validateForm()) {
        // If validation passes:
        showSuccess();
    }
});

// 3. Main Validation Function
function validateForm() {
    let isValid = true; // Assume form is valid initially

    // --- Validate Full Name ---
    const fullName = document.getElementById('fullName');
    if (fullName.value.trim() === "") {
        setError(fullName, "Full Name is required.");
        isValid = false;
    } else {
        setSuccess(fullName);
    }

    // --- Validate Contact Number ---
    const contactNumber = document.getElementById('contactNumber');
    const contactValue = contactNumber.value.trim();
    // Regex: Must be numbers only and exactly 11 digits
    const phonePattern = /^[0-9]{11}$/; 
    
    if (contactValue === "") {
        setError(contactNumber, "Contact number is required.");
        isValid = false;
    } else if (!phonePattern.test(contactValue)) {
        setError(contactNumber, "Must be exactly 11 digits (numbers only).");
        isValid = false;
    } else {
        setSuccess(contactNumber);
    }

    // --- Validate Email ---
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email regex

    if (email.value.trim() === "") {
        setError(email, "Email address is required.");
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        setError(email, "Please enter a valid email (e.g., name@email.com).");
        isValid = false;
    } else {
        setSuccess(email);
    }

    // --- Validate Gender (Radio Buttons) ---
    const genderGroup = document.getElementsByName('gender');
    const genderError = document.getElementById('error-gender');
    let genderSelected = false;

    for (let i = 0; i < genderGroup.length; i++) {
        if (genderGroup[i].checked) {
            genderSelected = true;
            break;
        }
    }

    if (!genderSelected) {
        genderError.innerText = "Please select a gender.";
        genderError.classList.add('visible');
        isValid = false;
    } else {
        genderError.classList.remove('visible');
    }

    // --- Validate Academic Program ---
    const academicInfo = document.getElementById('academicInfo');
    if (academicInfo.value.trim() === "") {
        setError(academicInfo, "Academic Program is required.");
        isValid = false;
    } else {
        setSuccess(academicInfo);
    }

    // --- Validate Year Level ---
    const year = document.getElementById('year');
    if (year.value === "") {
        setError(year, "Please select a year level.");
        isValid = false;
    } else {
        setSuccess(year);
    }

    return isValid; // Returns true if all checks passed, false if any failed
}

// Helper function to show error styles
function setError(inputElement, message) {
    const errorDisplay = document.getElementById('error-' + inputElement.id);
    
    // Change border color
    inputElement.classList.add('input-error');
    
    // Show error message
    if(errorDisplay) {
        errorDisplay.innerText = message;
        errorDisplay.classList.add('visible');
    }
}

// Helper function to remove error styles
function setSuccess(inputElement) {
    const errorDisplay = document.getElementById('error-' + inputElement.id);
    
    // Remove error border
    inputElement.classList.remove('input-error');
    
    // Hide error message
    if(errorDisplay) {
        errorDisplay.classList.remove('visible');
    }
}

function showSuccess() {
    // Hide form and show success message (Optional interaction style)
    successBox.style.display = 'block';
    
    // Scroll to top
    window.scrollTo(0, 0);

    // Optional: Reset form after 3 seconds
    setTimeout(() => {
        successBox.style.display = 'none';
        form.reset();
        // Remove all success/error styles
        const inputs = document.querySelectorAll('.input-error');
        inputs.forEach(input => input.classList.remove('input-error'));
    }, 3000);
}

function resetForm() {
    form.reset();
    successBox.style.display = 'none';
    
    // Clear all error messages visual cues
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.classList.remove('input-error');
    });
    const errorMsgs = document.querySelectorAll('.error-message');
    errorMsgs.forEach(msg => msg.classList.remove('visible'));
}