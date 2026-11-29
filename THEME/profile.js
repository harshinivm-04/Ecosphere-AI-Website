
// Load the saved profile photo on every page
document.addEventListener("DOMContentLoaded", function () {

    const savedProfilePhoto = localStorage.getItem("ecosphereProfilePhoto");

    // Find the profile image in the page header
    const profileImage = document.querySelector(".header-right img");

    // Update it if a photo has been uploaded
    if (savedProfilePhoto && profileImage) {
        profileImage.src = savedProfilePhoto;
    }

});
