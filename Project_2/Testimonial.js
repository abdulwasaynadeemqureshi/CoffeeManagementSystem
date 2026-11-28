function submitReview() {
let name = document.getElementById("name").value;
let coffee = document.getElementById("coffee").value;
let rating = document.getElementById("rating").value;
let feedback = document.getElementById("Feedback").value;

    localStorage.setItem("name", name);
    localStorage.setItem("coffee", coffee);
    localStorage.setItem("rating", rating);
    localStorage.setItem("feedback", feedback);

    displayReview();

}

function displayReview() {

    document.getElementById("displayName").textContent =
        localStorage.getItem("name");

    document.getElementById("displayCoffee").textContent =
        localStorage.getItem("coffee");

    document.getElementById("displayRating").textContent =
        "★".repeat(Number(localStorage.getItem("rating")));

    document.getElementById("displayFeedback").textContent =
        localStorage.getItem("feedback");
}

// Display saved data when page reloads
if (localStorage.getItem("name") !== null) {
    displayReview();
}