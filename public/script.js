const observer = new IntersectionObserver ((entries) => {
    entries.forEach((entry) => {
    console.log(entry)
    if (entry.isIntersecting) {
    entry.target.classList.add('show');
    } else {
    entry.target.classList.remove('show');}
    });
});
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));


// document.getElementById("host").onclick = function(){
//     location.href = "./host.html"
// }

document.getElementById("join").onclick = function(){
    location.href = "./join.html"
}


document.addEventListener("DOMContentLoaded", function () {
    const loginLink = document.querySelector(".nav-links li a[href='./login.html']");

    // Check if the user is logged in
    if (localStorage.getItem("isLoggedIn") === "true") {
        loginLink.textContent = "Logout"; // Change text to 'Logout'
        loginLink.setAttribute("href", "#"); // Prevent navigating to login page

        // Add click event to handle logout
        loginLink.addEventListener("click", function (e) {
            e.preventDefault();
            localStorage.removeItem("isLoggedIn"); // Clear login state
            window.location.reload(); // Reload the page to update the button
        });
    }
});
