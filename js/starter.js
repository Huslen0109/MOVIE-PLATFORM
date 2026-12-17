// ===== Нэвтрэх хуудас (starter.html) =====
// LOGIN эсвэл Google/Facebook товч дарахад movie.html руу шилжинэ.

const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();               // хуудас дахин ачаалагдахгүй
    window.location.href = "movie.html";  // movie.html руу шилжинэ
});

document.querySelectorAll(".social-button").forEach(function (btn) {
    btn.addEventListener("click", function () {
        window.location.href = "movie.html";
    });
});
