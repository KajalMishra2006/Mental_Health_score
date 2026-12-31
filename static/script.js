
const API_URL =
    // "https://mental-health-score-1-ip6o.onrender.com/predict";
    "http://127.0.0.1:8000/predict";

const form = document.getElementById("predictionForm");

const predictBtn = document.getElementById("predictBtn");
const resetBtn = document.getElementById("resetBtn");

const scoreElement = document.getElementById("score");
const gaugeProgress = document.getElementById("gaugeProgress");
const gaugeDot = document.getElementById("gaugeDot");

const resultDescription =
    document.getElementById("resultDescription");

const analysisStatus =
    document.getElementById("analysisStatus");

const resultMessage =
    document.getElementById("resultMessage");

const resultText =
    document.getElementById("resultText");

const gaugeLength = 298.45;

// SCORE GAUGE FUNCTION

function updateGauge(value) {

    const score = Math.max(0, Math.min(10, value));

    const percentage = score / 10;

    scoreElement.textContent = score.toFixed(1);

    gaugeProgress.style.strokeDashoffset =
        gaugeLength * (1 - percentage);

    const angle = Math.PI * (1 - percentage);

    const x = 120 + 95 * Math.cos(angle);
    const y = 125 - 95 * Math.sin(angle);

    gaugeDot.setAttribute("cx", x);
    gaugeDot.setAttribute("cy", y);

    let scoreColor;

    if (score <= 2) {
        scoreColor = "#E53935";
    }
    else if (score <= 4) {
        scoreColor = "#FF8C32";
    }
    else if (score <= 6) {
        scoreColor = "#F5D547";
    }
    else if (score <= 8) {
        scoreColor = "#76B947";
    }
    else {
        scoreColor = "#16834A";
    }

    scoreElement.style.color = scoreColor;
}

// FORM SUBMISSION

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    resultMessage.classList.add("hidden");

    analysisStatus.classList.remove("hidden");

    analysisStatus.querySelector("h3").textContent =
        "Reading the signal...";

    analysisStatus.querySelector("p").textContent =
        "Running your habits through the model.";

    resultDescription.textContent =
        "Analyzing your lifestyle information...";

    predictBtn.disabled = true;
    predictBtn.textContent = "Analyzing...";

    const formData = new FormData(form);

    // Collect form data
    const data = {

        Age: Number(formData.get("Age")),

        Gender: formData.get("Gender"),

        country: formData.get("country"),

        Academic_Level: formData.get("Academic_Level"),

        Most_Used_Platform: formData.get("Most_Used_Platform"),

        Purpose_Of_Use: formData.get("Purpose_Of_Use"),

        Avg_Daily_Usage_Hours:
            Number(formData.get("Avg_Daily_Usage_Hours")),

        Daily_Unlocks:
            Number(formData.get("Daily_Unlocks")),

        Study_Hours:
            Number(formData.get("Study_Hours")),

        Physical_Activity_Hours:
            Number(formData.get("Physical_Activity_Hours")),

        Sleep_Hours_Per_Night:
            Number(formData.get("Sleep_Hours_Per_Night")),

        Stress_Level: formData.get("Stress_Level")

    };

    try {

        // Validate numeric fields
        const numericFields = [
            "Age",
            "Avg_Daily_Usage_Hours",
            "Daily_Unlocks",
            "Study_Hours",
            "Physical_Activity_Hours",
            "Sleep_Hours_Per_Night"
        ];

        for (const field of numericFields) {

            if (!Number.isFinite(data[field])) {
                throw new Error(
                    field + " must be a valid number."
                );
            }

        }

        // Send request to deployed FastAPI backend
        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        const responseData = await response.json();

        // Check API response
        if (!response.ok) {

            throw new Error(
                JSON.stringify(
                    responseData.detail || responseData
                )
            );

        }

        // Get prediction
        const prediction =
            Number(responseData.predicted_mental_health);

        if (!Number.isFinite(prediction)) {

            throw new Error(
                "Invalid prediction received from model."
            );

        }

        if (prediction < 0 || prediction > 10) {

            throw new Error(
                "Prediction is outside the 0–10 score range."
            );

        }

        // Update score gauge
        updateGauge(prediction);

        analysisStatus.classList.add("hidden");

        resultDescription.textContent =
            "Your prediction has been generated successfully.";

        resultMessage.classList.remove("hidden");

        resultText.textContent =
            "Your model has completed the analysis. This score is an estimate, not a clinical assessment.";

    }

    catch(error) {

        console.error("Prediction Error:", error);

        analysisStatus.classList.remove("hidden");

        analysisStatus.querySelector("h3").textContent =
            "Something went wrong.";

        analysisStatus.querySelector("p").textContent =
            error.message;

        resultDescription.textContent =
            "We couldn't complete your prediction. Please check your inputs and try again.";

    }

    finally {

        predictBtn.disabled = false;

        predictBtn.innerHTML =
            'Read my signal <span>→</span>';

    }

});

// RESET FORM

resetBtn.addEventListener("click", function() {

    form.reset();

    updateGauge(0);

    resultDescription.textContent =
        "Fill in the form and submit to generate a predicted mental health score from 0–10.";

    analysisStatus.classList.remove("hidden");

    analysisStatus.querySelector("h3").textContent =
        "Reading the signal...";

    analysisStatus.querySelector("p").textContent =
        "Waiting for your lifestyle information.";

    resultMessage.classList.add("hidden");

    predictBtn.disabled = false;

    predictBtn.innerHTML =
        'Read my signal <span>→</span>';

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});