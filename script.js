const cropData = {
    rice: {
        name: "Rice",
        heatwave: 1.0,
        flood: 1.2,
        drought: 1.1,
        storm: 0.9
    },
    wheat: {
        name: "Wheat",
        heatwave: 1.2,
        flood: 0.9,
        drought: 1.1,
        storm: 0.8
    },
    maize: {
        name: "Maize",
        heatwave: 1.1,
        flood: 1.0,
        drought: 1.2,
        storm: 1.0
    },
    cotton: {
        name: "Cotton",
        heatwave: 0.9,
        flood: 1.0,
        drought: 0.9,
        storm: 1.2
    }
};

const weatherData = {
    heatwave: {
        name: "Heatwave",
        damage: 25,
        advice: "Provide shade where possible, irrigate crops during cooler hours and use mulching to reduce soil moisture loss."
    },
    flood: {
        name: "Flood",
        damage: 30,
        advice: "Improve field drainage, remove standing water and protect crops from further waterlogging."
    },
    drought: {
        name: "Drought",
        damage: 35,
        advice: "Use drip irrigation, conserve water, apply mulch and consider drought-tolerant crop varieties."
    },
    storm: {
        name: "Storm",
        damage: 25,
        advice: "Support weak plants, improve field protection and inspect crops for wind and water damage."
    }
};

const severityMultiplier = {
    mild: 0.5,
    moderate: 1,
    severe: 1.6
};

const severityName = {
    mild: "Mild",
    moderate: "Moderate",
    severe: "Severe"
};

const simulateBtn = document.getElementById("simulateBtn");

simulateBtn.addEventListener("click", function () {

    const crop = document.getElementById("crop").value;
    const weather = document.getElementById("weather").value;
    const severity = document.getElementById("severity").value;

    const selectedCrop = cropData[crop];
    const selectedWeather = weatherData[weather];

    // Calculate estimated crop damage
    let damage = selectedWeather.damage *
                 severityMultiplier[severity] *
                 selectedCrop[weather];

    damage = Math.min(95, Math.round(damage));

    // Calculate remaining crop health
    const health = 100 - damage;

    // Determine crop condition
    let condition;

    if (damage < 20) {
        condition = "Good";
    } else if (damage < 45) {
        condition = "Moderately Affected";
    } else if (damage < 70) {
        condition = "Severely Affected";
    } else {
        condition = "Critical";
    }

    // Display results
    document.getElementById("placeholder").hidden = true;
    document.getElementById("results").hidden = false;

    document.getElementById("loss").textContent = damage + "%";
    document.getElementById("damageText").textContent = damage + "%";
    document.getElementById("healthText").textContent = health + "%";

    document.getElementById("damageBar").style.width = damage + "%";
    document.getElementById("healthBar").style.width = health + "%";

    document.getElementById("cropResult").textContent = selectedCrop.name;
    document.getElementById("weatherResult").textContent = selectedWeather.name;
    document.getElementById("severityResult").textContent = severityName[severity];
    document.getElementById("condition").textContent = condition;

    // Display farming recommendations
    document.getElementById("recommendation").textContent =
        selectedWeather.advice;

});