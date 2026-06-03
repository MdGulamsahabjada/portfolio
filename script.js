// Search input select karo
const searchInput = document.querySelector("input");

// Enter press hone par search message dikhaye
searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        const searchText = searchInput.value.trim();

        if (searchText === "") {
            alert("Please enter a restaurant name!");
        } else {
            alert(`Searching for: ${searchText}`);
        }
    }
});

// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Foodie!");
    
});
const btn = document.getElementById("searchBtn");

btn.addEventListener("click", () => {
    const value = document.getElementById("searchBox").value;

    if (value === "") {
        alert("Please enter something!");
    } else {
        alert("Searching for: " + value);
    }
});
