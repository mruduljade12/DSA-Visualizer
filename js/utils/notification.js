let notificationTimer;


// Display Notification

function showNotification(message, type = "success") {

    const notification =
        document.getElementById("notification");

    clearTimeout(notificationTimer);

    notification.textContent = message;

    notification.className =
        `notification ${type} show`;

    notificationTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}


// Add Operation History

function addHistory(message) {

    const historyContainer =
        document.getElementById("historyContainer");

    const emptyMessage =
        historyContainer.querySelector(".empty-message");

    if (emptyMessage) {

        emptyMessage.remove();

    }

    const historyItem =
        document.createElement("div");

    historyItem.className = "history-item fade-in";

    const operation =
        document.createElement("span");

    operation.textContent = message;

    const time =
        document.createElement("span");

    time.className = "history-time";

    time.textContent =
        new Date().toLocaleTimeString();

    historyItem.appendChild(operation);

    historyItem.appendChild(time);

    historyContainer.prepend(historyItem);

}


// Clear History

function initializeHistory() {

    const clearHistory =
        document.getElementById("clearHistory");

    clearHistory.addEventListener("click", () => {

        document.getElementById(
            "historyContainer"
        ).innerHTML = `

            <p class="empty-message">
                No operations performed.
            </p>

        `;

        showNotification(
            "Operation history cleared.",
            "info"
        );

    });

}