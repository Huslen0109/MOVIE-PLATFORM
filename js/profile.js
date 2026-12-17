const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const languageInput = document.getElementById("language");

const profileName = document.getElementById("profileName");
const profileForm = document.getElementById("profileForm");

const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const avatarInput = document.getElementById("avatarInput");
const avatarImage = document.getElementById("avatarImage");
const defaultAvatar = document.getElementById("defaultAvatar");

const message = document.getElementById("message");


// Load saved information

function loadProfile() {

    const saved = JSON.parse(
        localStorage.getItem("lightflixProfile") || "{}"
    );

    nameInput.value = saved.name || "Guest";
    emailInput.value = saved.email || "";
    languageInput.value = saved.language || "en";

    profileName.textContent = nameInput.value;

    const savedAvatar = localStorage.getItem("lightflixAvatar");

    if (savedAvatar) {
        avatarImage.src = savedAvatar;
        avatarImage.hidden = false;
        defaultAvatar.style.display = "none";
    }
}


// Enable or disable editing

function setEditing(enabled) {

    nameInput.disabled = !enabled;
    emailInput.disabled = !enabled;
    languageInput.disabled = !enabled;
    saveBtn.disabled = !enabled;

}


// Edit Profile

editBtn.addEventListener("click", function () {

    setEditing(true);

    nameInput.focus();

    message.textContent = "";

});


// Save Changes

profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const profile = {
        name: nameInput.value.trim() || "Guest",
        email: emailInput.value,
        language: languageInput.value
    };

    localStorage.setItem(
        "lightflixProfile",
        JSON.stringify(profile)
    );

    profileName.textContent = profile.name;

    nameInput.value = profile.name;

    setEditing(false);

    message.textContent = "Profile updated successfully!";

});


// Cancel

cancelBtn.addEventListener("click", function () {

    loadProfile();

    setEditing(false);

    message.textContent = "";

});


// Change profile picture

avatarInput.addEventListener("change", function () {

    const file = avatarInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Please select an image smaller than 2 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {

        try {

            localStorage.setItem(
                "lightflixAvatar",
                reader.result
            );

            avatarImage.src = reader.result;

            avatarImage.hidden = false;

            defaultAvatar.style.display = "none";

        } catch (error) {

            alert("Unable to save the image.");

        }

    };

    reader.readAsDataURL(file);

});


loadProfile();

setEditing(false);
