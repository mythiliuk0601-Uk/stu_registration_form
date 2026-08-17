const form = document.getElementById("studentForm");


// ========================================
// ERROR MESSAGE FUNCTION
// ========================================

function showError(errorId, message) {

    const errorElement = document.getElementById(errorId);

    errorElement.textContent = message;
}


// ========================================
// INPUT VALID / INVALID
// ========================================

function setInputStatus(input, isValid) {

    if (!input) {
        return;
    }

    input.classList.remove("valid");
    input.classList.remove("invalid");

    if (isValid) {

        input.classList.add("valid");

    } else {

        input.classList.add("invalid");
    }
}


// ========================================
// NAME VALIDATION
// ========================================

function isValidName(name) {

    const pattern = /^[A-Za-z ]{2,40}$/;

    return pattern.test(name.trim());
}


// ========================================
// MAIN VALIDATION
// ========================================

function validateForm() {

    let valid = true;


    // ------------------------------------
    // ROLL NUMBER
    // ------------------------------------

    const rollNo = document.getElementById("rollNo");

    if (!/^[A-Za-z0-9-]{2,15}$/.test(rollNo.value.trim())) {

        showError(
            "rollNoError",
            "Enter a valid roll number."
        );

        setInputStatus(rollNo, false);

        valid = false;

    } else {

        showError("rollNoError", "");

        setInputStatus(rollNo, true);
    }


    // ------------------------------------
    // FIRST NAME
    // ------------------------------------

    const firstName =
        document.getElementById("firstName");

    if (!isValidName(firstName.value)) {

        showError(
            "firstNameError",
            "Enter a valid first name."
        );

        setInputStatus(firstName, false);

        valid = false;

    } else {

        showError("firstNameError", "");

        setInputStatus(firstName, true);
    }


    // ------------------------------------
    // LAST NAME
    // ------------------------------------

    const lastName =
        document.getElementById("lastName");

    if (!isValidName(lastName.value)) {

        showError(
            "lastNameError",
            "Enter a valid last name."
        );

        setInputStatus(lastName, false);

        valid = false;

    } else {

        showError("lastNameError", "");

        setInputStatus(lastName, true);
    }


    // ------------------------------------
    // FATHER'S NAME
    // ------------------------------------

    const fatherName =
        document.getElementById("fatherName");

    if (!isValidName(fatherName.value)) {

        showError(
            "fatherNameError",
            "Enter a valid father's name."
        );

        setInputStatus(fatherName, false);

        valid = false;

    } else {

        showError("fatherNameError", "");

        setInputStatus(fatherName, true);
    }


    // ------------------------------------
    // DATE OF BIRTH
    // ------------------------------------

    const dob =
        document.getElementById("dob");

    if (dob.value === "") {

        showError(
            "dobError",
            "Please select your date of birth."
        );

        setInputStatus(dob, false);

        valid = false;

    } else {

        const birthDate =
            new Date(dob.value + "T00:00:00");

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (birthDate > today) {

            showError(
                "dobError",
                "Date of birth cannot be in the future."
            );

            setInputStatus(dob, false);

            valid = false;

        } else {

            showError("dobError", "");

            setInputStatus(dob, true);
        }
    }


    // ------------------------------------
    // MOBILE NUMBER
    // ------------------------------------

    const mobile =
        document.getElementById("mobile");

    const mobilePattern =
        /^[6-9][0-9]{9}$/;

    if (!mobilePattern.test(mobile.value.trim())) {

        showError(
            "mobileError",
            "Enter a valid 10-digit mobile number."
        );

        setInputStatus(mobile, false);

        valid = false;

    } else {

        showError("mobileError", "");

        setInputStatus(mobile, true);
    }


    // ------------------------------------
    // EMAIL
    // ------------------------------------

    const email =
        document.getElementById("email");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {

        showError(
            "emailError",
            "Enter a valid email address."
        );

        setInputStatus(email, false);

        valid = false;

    } else {

        showError("emailError", "");

        setInputStatus(email, true);
    }


    // ------------------------------------
    // PASSWORD
    // ------------------------------------

    const password =
        document.getElementById("password");

    /*
       Password requirements:

       Minimum 8 characters
       At least one letter
       At least one number
       At least one special character
    */

    const passwordPattern =
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;

    if (!passwordPattern.test(password.value)) {

        showError(
            "passwordError",
            "Use 8+ characters with letter, number and special character."
        );

        setInputStatus(password, false);

        valid = false;

    } else {

        showError("passwordError", "");

        setInputStatus(password, true);
    }


    // ------------------------------------
    // GENDER
    // ------------------------------------

    const gender =
        document.querySelector(
            'input[name="gender"]:checked'
        );

    if (!gender) {

        showError(
            "genderError",
            "Please select gender."
        );

        valid = false;

    } else {

        showError("genderError", "");
    }


    // ------------------------------------
    // DEPARTMENT
    // ------------------------------------

    const departments =
        document.querySelectorAll(
            'input[name="department"]:checked'
        );

    if (departments.length === 0) {

        showError(
            "departmentError",
            "Please select a department."
        );

        valid = false;

    } else {

        showError(
            "departmentError",
            ""
        );
    }


    // ------------------------------------
    // COURSE
    // ------------------------------------

    const course =
        document.getElementById("course");

    if (course.value === "") {

        showError(
            "courseError",
            "Please select a course."
        );

        setInputStatus(course, false);

        valid = false;

    } else {

        showError("courseError", "");

        setInputStatus(course, true);
    }


    // ------------------------------------
    // STUDENT PHOTO
    // ------------------------------------

    const photo =
        document.getElementById("studentPhoto");

    if (photo.files.length === 0) {

        showError(
            "photoError",
            "Please upload a student photo."
        );

        valid = false;

    } else {

        const file = photo.files[0];

        const allowedTypes = [
            "image/jpeg",
            "image/png"
        ];

        // Check file type

        if (!allowedTypes.includes(file.type)) {

            showError(
                "photoError",
                "Only JPG and PNG images are allowed."
            );

            valid = false;

        }

        // Check file size

        else if (
            file.size >
            2 * 1024 * 1024
        ) {

            showError(
                "photoError",
                "Photo must be 2 MB or less."
            );

            valid = false;

        } else {

            showError(
                "photoError",
                ""
            );
        }
    }


    // ------------------------------------
    // CITY
    // ------------------------------------

    const city =
        document.getElementById("city");

    if (!isValidName(city.value)) {

        showError(
            "cityError",
            "Enter a valid city name."
        );

        setInputStatus(city, false);

        valid = false;

    } else {

        showError("cityError", "");

        setInputStatus(city, true);
    }


    // ------------------------------------
    // ADDRESS
    // ------------------------------------

    const address =
        document.getElementById("address");

    if (address.value.trim().length < 10) {

        showError(
            "addressError",
            "Address must contain at least 10 characters."
        );

        setInputStatus(address, false);

        valid = false;

    } else {

        showError("addressError", "");

        setInputStatus(address, true);
    }


    return valid;
}


// ========================================
// FORM SUBMIT
// ========================================

form.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const successMessage =
            document.getElementById(
                "successMessage"
            );

        successMessage.textContent = "";


        // Validate

        const isValid =
            validateForm();


        if (isValid) {

            successMessage.textContent =
                "Registration successful! All details are valid.";

            // You can later send the form data
            // to a backend/database here.

        }

    }
);


// ========================================
// RESET FORM
// ========================================

document
    .getElementById("resetButton")
    .addEventListener(
        "click",
        function() {

            setTimeout(
                function() {

                    document
                        .querySelectorAll(
                            ".valid, .invalid"
                        )
                        .forEach(
                            function(element) {

                                element.classList.remove(
                                    "valid"
                                );

                                element.classList.remove(
                                    "invalid"
                                );
                            }
                        );


                    document
                        .querySelectorAll(
                            ".error"
                        )
                        .forEach(
                            function(element) {

                                element.textContent = "";
                            }
                        );


                    document
                        .getElementById(
                            "successMessage"
                        )
                        .textContent = "";

                },
                0
            );

        }
    );