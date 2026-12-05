
// Graphique des inscriptions
new Chart(document.querySelector("#graph-inscriptions"), {

    type: "line",

    data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],

        datasets: [{
            label: "Inscriptions",
            data: [32, 45, 28, 19]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }

});


// Graphique des filières
new Chart(document.querySelector("#graph-filieres"), {

    type: "doughnut",

    data: {
        labels: ["Développement", "Data", "Intelligence Artificielle"],

        datasets: [{
            label: "Étudiants",
            data: [50, 30, 44]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }

});
