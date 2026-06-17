var map = L.map('map').setView([41.301952,69.242442], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);


var marker = L.marker([41.301952,69.242442]).addTo(map);

var circle = L.circle([41.301952,69.242442], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 2000 
}).addTo(map);


marker.bindPopup("<b>Sellix main filiali.</b>").openPopup();
circle.bindPopup("Yetkazib berish hududi");


// 1-filial
var marker1 = L.marker([41.3111, 69.2406]).addTo(map);

var circle1 = L.circle([41.3111, 69.2406], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.4,
    radius: 1200
}).addTo(map);

marker1.bindPopup("Tashkent City Mall филиал");


// 2-filial
var marker2 = L.marker([41.3385, 69.2857]).addTo(map);

var circle2 = L.circle([41.3385, 69.2857], {
    color: 'blue',
    fillColor: '#3388ff',
    fillOpacity: 0.4,
    radius: 1000
}).addTo(map);

marker2.bindPopup("ORIENT Business Center филиал");


// 3-filial
var marker3 = L.marker([41.3449, 69.3374]).addTo(map);

var circle3 = L.circle([41.3449, 69.3374], {
    color: 'green',
    fillColor: '#32cd32',
    fillOpacity: 0.4,
    radius: 1300
}).addTo(map);

marker3.bindPopup("POYTAXT филиал");


// 4-filial
var marker4 = L.marker([41.3220, 69.2288]).addTo(map);

var circle4 = L.circle([41.3220, 69.2288], {
    color: 'purple',
    fillColor: '#8000ff',
    fillOpacity: 0.4,
    radius: 1000
}).addTo(map);

marker4.bindPopup("Samarqand Darvoza филиал");


// 5-filial
var marker5 = L.marker([41.2922, 69.2797]).addTo(map);

var circle5 = L.circle([41.2922, 69.2797], {
    color: 'orange',
    fillColor: '#ff9900',
    fillOpacity: 0.4,
    radius: 1100
}).addTo(map);

marker5.bindPopup("Mirabad Bazaar филиал");


// 6-filial
var marker6 = L.marker([41.3269, 69.2398]).addTo(map);

var circle6 = L.circle([41.3269, 69.2398], {
    color: 'black',
    fillColor: '#555',
    fillOpacity: 0.4,
    radius: 900
}).addTo(map);

marker6.bindPopup("Chorsu Bozor филиал");


// 7-filial
var marker7 = L.marker([41.3297, 69.2472]).addTo(map);

var circle7 = L.circle([41.3297, 69.2472], {
    color: 'brown',
    fillColor: '#8b4513',
    fillOpacity: 0.4,
    radius: 850
}).addTo(map);

marker7.bindPopup("C-Space Labzak филиал");


// 8-filial
var marker8 = L.marker([41.3655, 69.3158]).addTo(map);

var circle8 = L.circle([41.3655, 69.3158], {
    color: 'darkred',
    fillColor: '#b22222',
    fillOpacity: 0.4,
    radius: 1200
}).addTo(map);

marker8.bindPopup("Rooms Coworking филиал");


// 9-filial
var marker9 = L.marker([41.3398, 69.2911]).addTo(map);

var circle9 = L.circle([41.3398, 69.2911], {
    color: 'darkblue',
    fillColor: '#0000cd',
    fillOpacity: 0.4,
    radius: 950
}).addTo(map);

marker9.bindPopup("International Business Center филиал");


// 10-filial
var marker10 = L.marker([41.2747, 69.2294]).addTo(map);

var circle10 = L.circle([41.2747, 69.2294], {
    color: 'darkgreen',
    fillColor: '#006400',
    fillOpacity: 0.4,
    radius: 1400
}).addTo(map);

marker10.bindPopup("NEUS BUSINESS CENTER филиал");


// 11-filial
var marker11 = L.marker([41.3872, 69.3441]).addTo(map);

var circle11 = L.circle([41.3872, 69.3441], {
    color: 'cyan',
    fillColor: '#00cfff',
    fillOpacity: 0.35,
    radius: 2200
}).addTo(map);

marker11.bindPopup("Yunusobod филиал");


// 12-filial
var marker12 = L.marker([41.2485, 69.1897]).addTo(map);

var circle12 = L.circle([41.2485, 69.1897], {
    color: 'lime',
    fillColor: '#7fff00',
    fillOpacity: 0.35,
    radius: 2500
}).addTo(map);

marker12.bindPopup("Sergeli филиал");


// 13-filial
var marker13 = L.marker([41.3568, 69.1683]).addTo(map);

var circle13 = L.circle([41.3568, 69.1683], {
    color: 'magenta',
    fillColor: '#ff00ff',
    fillOpacity: 0.35,
    radius: 2100
}).addTo(map);

marker13.bindPopup("Olmazor филиал");


// 14-filial
var marker14 = L.marker([41.2194, 69.2718]).addTo(map);

var circle14 = L.circle([41.2194, 69.2718], {
    color: 'gold',
    fillColor: '#ffd700',
    fillOpacity: 0.35,
    radius: 2600
}).addTo(map);

marker14.bindPopup("Yakkasaroy филиал");


// 15-filial
var marker15 = L.marker([41.4183, 69.2952]).addTo(map);

var circle15 = L.circle([41.4183, 69.2952], {
    color: 'navy',
    fillColor: '#001f7f',
    fillOpacity: 0.35,
    radius: 2300
}).addTo(map);

marker15.bindPopup("TTZ филиал");

// 16-filial
var marker16 = L.marker([40.9983, 71.6726]).addTo(map);

var circle16 = L.circle([40.9983, 71.6726], {
    color: 'red',
    fillColor: '#ff4d4d',
    fillOpacity: 0.35,
    radius: 4500
}).addTo(map);

marker16.bindPopup("Namangan филиал");


// 17-filial
var marker17 = L.marker([40.7821, 72.3442]).addTo(map);

var circle17 = L.circle([40.7821, 72.3442], {
    color: 'blue',
    fillColor: '#4da6ff',
    fillOpacity: 0.35,
    radius: 5000
}).addTo(map);

marker17.bindPopup("Andijon филиал");


// 18-filial
var marker18 = L.marker([39.6542, 66.9597]).addTo(map);

var circle18 = L.circle([39.6542, 66.9597], {
    color: 'green',
    fillColor: '#32cd32',
    fillOpacity: 0.35,
    radius: 5500
}).addTo(map);

marker18.bindPopup("Samarqand филиал");


// 19-filial
var marker19 = L.marker([40.1039, 65.3688]).addTo(map);

var circle19 = L.circle([40.1039, 65.3688], {
    color: 'purple',
    fillColor: '#b266ff',
    fillOpacity: 0.35,
    radius: 5200
}).addTo(map);

marker19.bindPopup("Navoiy филиал");


// 20-filial
var marker20 = L.marker([40.5286, 70.9428]).addTo(map);

var circle20 = L.circle([40.5286, 70.9428], {
    color: 'orange',
    fillColor: '#ff9933',
    fillOpacity: 0.35,
    radius: 4800
}).addTo(map);

marker20.bindPopup("Farg‘ona филиал");