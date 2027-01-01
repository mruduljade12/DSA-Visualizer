let animationSpeed = 1;

let operationRunning = false;


// Initialize Speed Controller

function initializeSpeedController() {

    const speedRange =
        document.getElementById("speedRange");

    const speedValue =
        document.getElementById("speedValue");

    speedRange.addEventListener("input", () => {

        animationSpeed = Number(speedRange.value);

        speedValue.textContent =
            `${animationSpeed}x`;

        document.documentElement.style.setProperty(
            "--animation-duration",
            `${500 / animationSpeed}ms`
        );

    });

}


// Animation Delay

function delay(milliseconds = 500) {

    return new Promise((resolve) => {

        setTimeout(
            resolve,
            milliseconds / animationSpeed
        );

    });

}


// Disable Controls During Animation

function lockControls() {

    operationRunning = true;

    const elements = document.querySelectorAll(
        "#controls button, #controls input"
    );

    elements.forEach((element) => {

        element.disabled = true;

    });

}


// Enable Controls After Animation

function unlockControls() {

    operationRunning = false;

    const elements = document.querySelectorAll(
        "#controls button, #controls input"
    );

    elements.forEach((element) => {

        element.disabled = false;

    });

}


// Display Pseudocode

function displayPseudocode(lines) {

    const container =
        document.getElementById("pseudocode");

    container.innerHTML = "";

    lines.forEach((line, index) => {

        const codeLine =
            document.createElement("div");

        codeLine.className = "code-line";

        codeLine.id = `code-line-${index}`;

        codeLine.textContent =
            `${index + 1}. ${line}`;

        container.appendChild(codeLine);

    });

}


// Highlight Pseudocode

function highlightLine(index) {

    const lines =
        document.querySelectorAll(".code-line");

    lines.forEach((line) => {

        line.classList.remove("active");

    });

    const currentLine =
        document.getElementById(`code-line-${index}`);

    if (currentLine) {

        currentLine.classList.add("active");

    }

}


// Display Current Operation

function updateStatus(message) {

    document.getElementById(
        "operationStatus"
    ).textContent = message;

}


// Display Data Structure Size

function updateSize(size) {

    document.getElementById(
        "sizeDisplay"
    ).textContent = `Size: ${size}`;

}


// Display Complexity Table

function displayComplexity(operations) {

    const complexityBody =
        document.getElementById("complexityBody");

    complexityBody.innerHTML = "";

    operations.forEach((operation) => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${operation.name}</td>

            <td>${operation.time}</td>

            <td>${operation.space}</td>

        `;

        complexityBody.appendChild(row);

    });

}