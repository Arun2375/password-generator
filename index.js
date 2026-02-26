const btnEl = document.getElementById("generateBtn");
const inputEl = document.getElementById("input");
const copyIcon = document.getElementById("copyIcon");
const alertBox = document.getElementById("alert");

//Generate Button
btnEl.addEventListener("click", () => {
    createPassword();
});

function createPassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        password += chars[randomNum];
    }

    inputEl.value = password;
}

//Copy Icon
copyIcon.addEventListener("click", () => {

    if (inputEl.value !== "") {

        navigator.clipboard.writeText(inputEl.value);

        alertBox.classList.add("active");

        setTimeout(() => {
            alertBox.classList.remove("active");
        }, 2000);

    }

});