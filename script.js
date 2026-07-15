/*
============================================================
  VisionOps  Project - Shared JavaScript
  File: script.js
  
  Purpose:
  This file adds interactivity to all pages in the project.
  Because every page loads this same file, each feature first
  checks whether its required HTML element exists before trying
  to use it. This prevents errors on pages that do not include
  a particular dashboard control or form.

  Features:
  1. Light/dark theme switcher
  2. Simulated dashboard telemetry updates
  3. Event-table severity filtering
  4. Contact-form validation and confirmation
  5. Automatic current year in the footer
============================================================
*/

/* ==========================================================
   FEATURE 1: LIGHT/DARK THEME SWITCHER
   ========================================================== */

// Search the current page for the button whose id is "themeButton".
// getElementById returns the matching element, or null if it is absent.
const themeButton = document.getElementById("themeButton");

// Only register the click event when the theme button exists.
// This defensive check keeps the shared file safe on every page.
if (themeButton) {
    // Run the anonymous function each time the user clicks the button.
    themeButton.addEventListener("click", function () {
        // Add the "dark" class when it is missing, or remove it when present.
        // The body.dark CSS rule changes the project color variables.
        document.body.classList.toggle("dark");

        // Update the button label so it describes the mode the user can switch to.
        // The conditional (ternary) operator chooses one of two text values.
        themeButton.textContent = document.body.classList.contains("dark")
            ? "Light Mode"
            : "Dark Mode";
    });
}

/* ==========================================================
   FEATURE 2: SIMULATED LIVE DASHBOARD METRICS
   ========================================================== */

// Store references to the four dashboard headings that display live values.
// These ids appear only in dashboard.html.
const packetCount = document.getElementById("packetCount");
const activeDevices = document.getElementById("activeDevices");
const modelConfidence = document.getElementById("modelConfidence");
const uptime = document.getElementById("uptime");

// Start the simulation only when all four required elements are available.
if (packetCount && activeDevices && modelConfidence && uptime) {
    // Beginning number of packets processed by the simulated system.
    let packets = 12480;

    // Number of connected devices. This value remains constant in this demo.
    let devices = 7;

    // Beginning AI confidence percentage.
    let confidence = 94.3;

    // Counts how many seconds the current browser session has been active.
    let seconds = 0;

    // setInterval repeatedly runs the supplied function every 1,000 milliseconds.
    setInterval(function () {
        // Add a random whole-number packet increase between 5 and 29.
        packets += Math.floor(Math.random() * 25) + 5;

        // Adjust confidence slightly up or down.
        // Math.max prevents it from falling below 88.
        // Math.min prevents it from rising above 99.9.
        confidence = Math.min(
            99.9,
            Math.max(88, confidence + (Math.random() - 0.5))
        );

        // Increase the elapsed-session counter by one second.
        seconds += 1;

        // Write the updated JavaScript values into the visible HTML headings.
        // toLocaleString adds thousands separators to the packet count.
        packetCount.textContent = packets.toLocaleString();
        activeDevices.textContent = devices;

        // toFixed(1) displays exactly one digit after the decimal point.
        modelConfidence.textContent = confidence.toFixed(1) + "%";
        uptime.textContent = seconds + " sec";
    }, 1000);
}

/* ==========================================================
   FEATURE 3: TELEMETRY EVENT SEVERITY FILTER
   ========================================================== */

// Find the drop-down menu used to choose All, Normal, Warning, or Alert.
const severityFilter = document.getElementById("severityFilter");

// Add filtering behavior only on the page that contains the menu.
if (severityFilter) {
    // The change event fires whenever the user selects a different option.
    severityFilter.addEventListener("change", function () {
        // Read the selected option value from the drop-down menu.
        const selected = severityFilter.value;

        // Select every table row inside the event table body.
        // querySelectorAll returns a collection of all matching rows.
        const rows = document.querySelectorAll("#eventTable tbody tr");

        // Examine each telemetry row one at a time.
        rows.forEach(function (row) {
            // Read the row's custom data-severity HTML attribute.
            // For example, data-severity="warn" becomes row.dataset.severity.
            const severity = row.dataset.severity;

            // Show the row when "all" is selected or when severities match.
            // Otherwise, use display: none to hide the row.
            row.style.display =
                selected === "all" || severity === selected ? "" : "none";
        });
    });
}

/* ==========================================================
   FEATURE 4: CONTACT FORM VALIDATION AND CONFIRMATION
   ========================================================== */

// Locate the contact form and the paragraph reserved for its status message.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Continue only when both related elements exist on contact.html.
if (contactForm && formMessage) {
    // Listen for the user to submit the form.
    contactForm.addEventListener("submit", function (event) {
        // Prevent the browser's normal submission and page reload.
        // This project demonstrates client-side behavior only.
        event.preventDefault();

        // checkValidity tests required fields, input types, and minlength rules.
        if (!contactForm.checkValidity()) {
            // Ask the browser to display its built-in validation messages.
            contactForm.reportValidity();

            // Stop this submit-handler function until the user corrects the form.
            return;
        }

        // Read the entered name so the confirmation can be personalized.
        const name = document.getElementById("name").value;

        // Build and display a confirmation message using the submitted name.
        formMessage.textContent =
            "Thank you, " + name + ". Your message has been prepared successfully.";

        // Remove the hidden utility class so the status paragraph becomes visible.
        formMessage.classList.remove("hidden");

        // Clear the form controls after successful validation.
        contactForm.reset();
    });
}

/* ==========================================================
   FEATURE 5: AUTOMATIC FOOTER YEAR
   ========================================================== */

// Find the span used for the copyright year in the shared footer.
const year = document.getElementById("year");

// Insert the current four-digit year when the span exists.
if (year) {
    // new Date() creates the current date and getFullYear() extracts its year.
    year.textContent = new Date().getFullYear();
}
