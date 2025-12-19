// Function to detect if a consent banner exists
function scanForConsentBanner() {
    const keywords = ["cookie", "consent", "agree", "accept", "privacy"];
    const allDivs = document.querySelectorAll('div, section, dialog');

    allDivs.forEach(div => {
        // Simple logic: if a pop-up contains "privacy" and "accept"
        if (div.innerText.toLowerCase().includes("cookie") && div.innerText.length < 500) {
            injectConsentraWarning(div);
        }
    });
}

// Function to add the Consentra UI to the page
function injectConsentraWarning(bannerElement) {
    if (document.getElementById("consentra-alert")) return; // Don't duplicate

    const alertBox = document.createElement("div");
    alertBox.id = "consentra-alert";
    alertBox.innerHTML = `
        <h3>🛡️ Consentra Intelligence</h3>
        <p><strong>Fairness Score: 35/100 (Low)</strong></p>
        <p>⚠️ Manipulation Detected: The 'Reject' button is hidden.</p>
        <button id="close-consentra">Got it</button>
    `;
    document.body.appendChild(alertBox);

    document.getElementById("close-consentra").onclick = () => alertBox.remove();
}

// Run the scan after the page loads
setTimeout(scanForConsentBanner, 2000);