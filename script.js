function getLocation() {
    const loc = document.getElementById("loc");

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        loc.innerHTML = "Geolocation is not supported by this browser.";
        loc.classList.add("show");
    }
}

function showPosition(position) {
    const loc = document.getElementById("loc");

    loc.innerHTML = 
        "Latitude: " + position.coords.latitude.toFixed(4) +
        "<br>Longitude: " + position.coords.longitude.toFixed(4);

    // Trigger animation
    loc.classList.remove("show");
    void loc.offsetWidth; // restart animation
    loc.classList.add("show");
}
