// A small welcome message using the browser's alert box.
function welcomeMessage() {
    alert("Welcome to Birdscape! Explore and learn about birds.");
}

// ---------- Bird photos ----------
// Photos are taken from the Wikipedia article of each bird, so the photo
// always matches the bird name. If the internet is off, a bird icon is shown.
function wikiImageUrl(title, width, callback) {
    let url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_"));
    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.thumbnail) {
                callback(data.thumbnail.source.replace(/\/\d+px-/, "/" + width + "px-"), data.thumbnail.source);
            }
        })
        .catch(function() {
            // keep the placeholder if the photo cannot be loaded
        });
}

function loadBirdPhotos() {
    let images = document.querySelectorAll("img[data-wiki]");
    for (let i = 0; i < images.length; i++) {
        (function(img) {
            wikiImageUrl(img.getAttribute("data-wiki"), 500, function(bigUrl, smallUrl) {
                img.onerror = function() {
                    img.onerror = null;
                    img.src = smallUrl;
                };
                img.src = bigUrl;
            });
        })(images[i]);
    }

    let hero = document.querySelector("[data-wiki-bg]");
    if (hero) {
        wikiImageUrl(hero.getAttribute("data-wiki-bg"), 1280, function(bigUrl, smallUrl) {
            hero.style.background = "linear-gradient(90deg, rgba(15,42,31,.88), rgba(15,42,31,.22)), url('" + bigUrl + "') center 30%/cover";
        });
    }
}

window.addEventListener("load", loadBirdPhotos);
