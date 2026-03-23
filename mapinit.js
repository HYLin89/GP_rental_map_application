

let zoom = 17; // 0 - 18
let center = [25.0528378, 121.5443632]; // 中心點座標
export let map = L.map('map').setView(center, zoom);
export function init(){
    L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>', // 商用時必須要有版權出處
        zoomControl: true , // 是否秀出 - + 按鈕
        minZoom: 14
    }).addTo(map);

} ;





