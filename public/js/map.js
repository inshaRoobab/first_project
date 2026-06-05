
const coordinates =coordinatesMaps;
console.log(coordinates); 
    const map = L.map('map').setView([28.6139, 77.2090], 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 13,
    }).addTo(map);
   


    L.marker([coordinates[1],coordinates[0] ],).addTo(map)
        .bindPopup("your location")
        .openPopup();