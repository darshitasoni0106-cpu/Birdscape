// Search bird cards by the text written in the search box.
function searchBirds() {
    let input = document.getElementById("birdSearch").value.toLowerCase();
    let cards = document.querySelectorAll(".bird-card");
    let count = 0;

    for (let i = 0; i < cards.length; i++) {
        let birdName = cards[i].innerText.toLowerCase();

        if (birdName.includes(input)) {
            cards[i].style.display = "block";
            count++;
        } else {
            cards[i].style.display = "none";
        }
    }

    document.getElementById("noBirds").style.display = count === 0 ? "block" : "none";
}

// Load the XML file and show the bird names and their scientific names.
function loadBirdXML() {
    fetch("xml/birds.xml")
        .then(function(response) {
            return response.text();
        })
        .then(function(data) {
            let parser = new DOMParser();
            let xmlDoc = parser.parseFromString(data, "text/xml");
            let birds = xmlDoc.getElementsByTagName("bird");
            let output = "";

            for (let i = 0; i < birds.length; i++) {
                let name = birds[i].getElementsByTagName("name")[0].textContent;
                let scientific = birds[i].getElementsByTagName("scientificName")[0].textContent;
                output += name + " — " + scientific + "\n";
            }

            document.getElementById("xmlOutput").innerText = output;
        })
        .catch(function() {
            document.getElementById("xmlOutput").innerText =
                "Please open this website using VS Code Live Server to load the XML file.";
        });
}