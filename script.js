// MARS IMAGE

document.getElementById("space-img").src =
"https://images-assets.nasa.gov/image/PIA12235/PIA12235~orig.jpg";


document.getElementById("space-title").innerText =
"Real Mars Surface Captured By NASA";



// ISS LOCATION

fetch("https://api.wheretheiss.at/v1/satellites/25544")

.then(response => response.json())

.then(data => {

document.getElementById("iss-location").innerText =

"Latitude: " + data.latitude +

" Longitude: " + data.longitude;

});



// SPACE NEWS

fetch("https://api.spaceflightnewsapi.net/v4/articles/?limit=3")

.then(response => response.json())

.then(data => {

let newsHtml = "";

data.results.forEach(article => {

newsHtml +=

"<h3>" + article.title + "</h3>" +

"<p>" + article.summary + "</p><hr>";

});

document.getElementById("news").innerHTML = newsHtml;

});