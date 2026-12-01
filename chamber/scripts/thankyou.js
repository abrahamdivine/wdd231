// Get the URL parameters
const params = new URLSearchParams(window.location.search);

// Display submitted information
document.querySelector("#first").textContent = params.get("first") || "Not provided";

document.querySelector("#last").textContent = params.get("last") || "Not provided";

document.querySelector("#email").textContent = params.get("email") || "Not provided";

document.querySelector("#phone").textContent = params.get("phone") || "Not provided";

document.querySelector("#organization").textContent = params.get("organization") || "Not provided";

// Display submission timestamp
const timestamp = params.get("timestamp");

if (timestamp) {
    document.querySelector("#timestamp").textContent =
        new Date(timestamp).toLocaleString();
} else {
    document.querySelector("#timestamp").textContent = "Not available";
}