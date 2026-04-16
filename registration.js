function validateAge() {
    let birthDate = document.getElementById("birthday").value;
    let errorMsg = document.getElementById("errorMsg");

    errorMsg.textContent = "";

    if (birthDate === "") {
        errorMsg.textContent = "Please select your birth date"
        return false;
    }

    let today = new Date();
    let dob = new Date(birthDate);

    let age = today.getFullYear() - dob.getFullYear();
    let m = today.getMonth() - dob.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    if (age < 18) {
        errorMsg.textContent = "You must be at least 18 years old.";
        return false;
    }

    return true;
}
