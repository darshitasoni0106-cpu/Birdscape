# Birdscape — Bird Species Identification Guide

Birdscape is a beginner-friendly, multi-page website created for a Web Development assignment.

## Pages
1. Home (`index.html`)
2. Bird Categories (`categories.html`)
3. Bird Species Guide (`species.html`)
4. Habitats (`habitats.html`)
5. Bird Quiz (`quiz.html`)
6. About & Contact (`about.html`)

## Technologies
- HTML5 semantic elements
- External CSS, Flexbox, CSS Grid and media queries
- Beginner-level JavaScript and DOM manipulation
- XML structured data

## Interactive features
- Search bird cards by name
- Load and display data from `xml/birds.xml`
- Multiple-choice bird quiz with score
- Contact form validation and DOM feedback

## How to run
1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension if needed.
4. Right-click `index.html` and select **Open with Live Server**.

Live Server is recommended because browsers may block JavaScript `fetch()` from reading the XML file when pages are opened directly using `file://`.

## Note
The contact form validates input in the browser only. It does not send or store messages on a server. Bird photographs are loaded from Wikipedia/Wikimedia Commons and therefore require an internet connection.