class AlgorithmController {

    constructor(container, options = {}) {

        this.container = container;

        this.steps = [];

        this.currentIndex = -1;

        this.state = "ready";

        this.timer = null;

        this.onStep = options.onStep || (() => {});

        this.onStart = options.onStart || (() => {});

        this.onComplete =
            options.onComplete || (() => {});

        this.onStop = options.onStop || (() => {});

        this.baseDelay = options.baseDelay || 900;

        this.completedOnce = false;

        this.createInterface();

        this.initializeEvents();

        this.updateInterface();

    }


    // =====================================
    // CREATE CONTROLLER INTERFACE
    // =====================================

    createInterface() {

        this.container.innerHTML = `

            <div class="algorithm-controller">

                <div class="algorithm-header">

                    <h3 data-role="title">
                        Algorithm Controller
                    </h3>

                    <span class="algorithm-status ready"
                          data-role="status">
                        Ready
                    </span>

                </div>


                <div class="algorithm-buttons">

                    <button class="algorithm-btn algorithm-play"
                            data-action="play">
                        ▶ Play
                    </button>

                    <button class="algorithm-btn algorithm-pause"
                            data-action="pause">
                        Ⅱ Pause
                    </button>

                    <button class="algorithm-btn algorithm-previous"
                            data-action="previous">
                        ◀ Previous
                    </button>

                    <button class="algorithm-btn algorithm-next"
                            data-action="next">
                        Next ▶
                    </button>

                    <button class="algorithm-btn algorithm-restart"
                            data-action="restart">
                        ↻ Restart
                    </button>

                    <button class="algorithm-btn algorithm-stop"
                            data-action="stop">
                        ■ Stop
                    </button>

                </div>


                <div class="algorithm-progress-section">

                    <div class="algorithm-progress-info">

                        <span data-role="step">
                            Step 0 of 0
                        </span>

                        <span data-role="percentage">
                            0%
                        </span>

                    </div>

                    <div class="algorithm-progress">

                        <div class="algorithm-progress-fill"
                             data-role="progress">
                        </div>

                    </div>

                </div>


                <div class="algorithm-explanation"
                     data-role="explanation"
                     aria-live="polite">

                    Select an algorithm to begin.

                </div>

            </div>

        `;

    }


    // =====================================
    // GET ELEMENT
    // =====================================

    getElement(role) {

        return this.container.querySelector(
            `[data-role="${role}"]`
        );

    }


    getButton(action) {

        return this.container.querySelector(
            `[data-action="${action}"]`
        );

    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    initializeEvents() {

        this.getButton("play")
            .addEventListener("click", () => {

                this.play();

            });

        this.getButton("pause")
            .addEventListener("click", () => {

                this.pause();

            });

        this.getButton("next")
            .addEventListener("click", () => {

                this.next();

            });

        this.getButton("previous")
            .addEventListener("click", () => {

                this.previous();

            });

        this.getButton("restart")
            .addEventListener("click", () => {

                this.restart();

            });

        this.getButton("stop")
            .addEventListener("click", () => {

                this.stop();

            });

    }


    // =====================================
    // LOAD ALGORITHM STEPS
    // =====================================

    load(title, steps) {

        this.clearTimer();

        this.steps = steps;

        this.currentIndex = -1;

        this.state = "ready";

        this.completedOnce = false;

        this.getElement("title").textContent = title;

        this.getElement(
            "explanation"
        ).textContent = "Algorithm loaded. Click Play or Next.";

        this.updateInterface();

    }


    // =====================================
    // PLAY
    // =====================================

    play() {

        if (
            this.steps.length === 0 ||
            this.state === "running"
        ) {

            return;

        }

        if (

            this.state === "completed" ||

            this.currentIndex === this.steps.length - 1

        ) {

            this.currentIndex = -1;

            this.completedOnce = false;

        }

        this.clearTimer();

        this.state = "running";

        this.onStart();

        this.updateInterface();

        this.advance();

    }


    // =====================================
    // AUTOMATIC ADVANCEMENT
    // =====================================

    advance() {

        if (this.state !== "running") return;

        if (this.currentIndex >= this.steps.length - 1) {

            this.finish();

            return;

        }

        this.currentIndex++;

        this.renderCurrentStep();

        if (this.currentIndex === this.steps.length - 1) {

            this.finish();

            return;

        }

        const speed =
            typeof animationSpeed === "number"
                ? animationSpeed
                : 1;

        this.timer = setTimeout(() => {

            this.advance();

        }, this.baseDelay / speed);

    }


    // =====================================
    // PAUSE
    // =====================================

    pause() {

        if (this.state !== "running") return;

        this.clearTimer();

        this.state = "paused";

        this.updateInterface();

    }


    // =====================================
    // NEXT STEP
    // =====================================

    next() {

        if (this.steps.length === 0) return;

        if (this.currentIndex >= this.steps.length - 1) {

            return;

        }

        this.clearTimer();

        this.onStart();

        this.state = "paused";

        this.currentIndex++;

        this.renderCurrentStep();

        if (this.currentIndex === this.steps.length - 1) {

            this.finish();

        }

    }


    // =====================================
    // PREVIOUS STEP
    // =====================================

    previous() {

        if (this.currentIndex <= 0) return;

        this.clearTimer();

        this.onStart();

        this.state = "paused";

        this.currentIndex--;

        this.renderCurrentStep();

    }


    // =====================================
    // RESTART
    // =====================================

    restart() {

        if (this.steps.length === 0) return;

        this.clearTimer();

        this.currentIndex = -1;

        this.completedOnce = false;

        this.state = "ready";

        this.play();

    }


    // =====================================
    // STOP
    // =====================================

    stop() {

        this.clearTimer();

        this.state = "stopped";

        this.currentIndex = -1;

        this.completedOnce = false;

        this.getElement(
            "explanation"
        ).textContent = "Algorithm execution stopped.";

        this.onStop();

        this.updateInterface();

    }


    // =====================================
    // COMPLETE
    // =====================================

    finish() {

        this.clearTimer();

        this.state = "completed";

        const firstCompletion = !this.completedOnce;

        this.completedOnce = true;

        this.updateInterface();

        this.onComplete(firstCompletion);

    }


    // =====================================
    // RENDER CURRENT STEP
    // =====================================

    renderCurrentStep() {

        const step = this.steps[this.currentIndex];

        if (!step) return;

        this.getElement(
            "explanation"
        ).textContent = step.message || "";

        this.onStep(

            step,

            this.currentIndex,

            this.steps

        );

        this.updateInterface();

    }


    // =====================================
    // UPDATE INTERFACE
    // =====================================

    updateInterface() {

        const total = this.steps.length;

        const current = this.currentIndex + 1;

        const percentage = total === 0

            ? 0

            : Math.round((current / total) * 100);

        const status = this.getElement("status");

        status.className =
            `algorithm-status ${this.state}`;

        status.textContent =

            this.state.charAt(0).toUpperCase() +

            this.state.slice(1);

        this.getElement("step").textContent =
            `Step ${current} of ${total}`;

        this.getElement("percentage").textContent =
            `${percentage}%`;

        this.getElement("progress").style.width =
            `${percentage}%`;


        // Button States

        this.getButton("play").disabled =

            total === 0 ||

            this.state === "running";

        this.getButton("pause").disabled =
            this.state !== "running";

        this.getButton("previous").disabled =

            this.currentIndex <= 0 ||

            this.state === "running";

        this.getButton("next").disabled =

            total === 0 ||

            this.currentIndex >= total - 1 ||

            this.state === "running";

        this.getButton("restart").disabled =
            total === 0;

        this.getButton("stop").disabled =

            total === 0 ||

            this.state === "stopped" ||

            this.state === "ready";

    }


    // =====================================
    // CLEAR TIMER
    // =====================================

    clearTimer() {

        if (this.timer !== null) {

            clearTimeout(this.timer);

            this.timer = null;

        }

    }


    // =====================================
    // RESET CONTROLLER
    // =====================================

    reset() {

        this.clearTimer();

        this.steps = [];

        this.currentIndex = -1;

        this.state = "ready";

        this.completedOnce = false;

        this.getElement("title").textContent =
            "Algorithm Controller";

        this.getElement("explanation").textContent =
            "Select an algorithm to begin.";

        this.updateInterface();

    }

}