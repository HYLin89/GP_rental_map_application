import {map} from './mapinit.js';

export function latlng_to_XY(lat,lng){
    const rawX=parseFloat(lat.split('°')[0])+parseFloat(lat.split('°')[1].split('\'')[0])/60+parseFloat(lat.split('°')[1].split('\'')[1].split('\"')[0])/3600;
    const rawY=parseFloat(lng.split('°')[0])+parseFloat(lng.split('°')[1].split('\'')[0])/60+parseFloat(lng.split('°')[1].split('\'')[1].split('\"')[0])/3600;
    const coor=[rawX,rawY];
    return coor
};




const simpleArea = document.querySelector('.simple.map-option-area');

export let markerList=[]
export function marker_new(x,y,houseType,icon,msg,Anytag){
    const coor=[x,y];
    const marker = L.marker(coor, {
    title: houseType, // 跟 <a> 的 title 一樣
    opacity: 1.0,
    riseOnHover: true,
    riseOffset:300,
    icon:icon,
    });
    
    if (msg.length!=0){
        // marker.customtags=(Anytag.split(','));
        marker.customtags=(Anytag.split(',')).concat('query',msg[4].split('/'));
        
        marker.addTo(map);
        markerList.push(marker);
        marker.bindPopup(`
            <a href=${msg[0]} class='msg font-content' target='_blank'><div class="house-color footer-item">坪數：${msg[1]} 坪    價格：${msg[2]}元/月<ul class='msg-item'><li>${msg[4]}</li><li>&#9888 ${msg[3]}</li></ul></div></a>
        `).openPopup();
    }else{
        marker.addTo(map);
        marker.bindPopup('<div class="msg footer-item">'+houseType+'</div>').openPopup();
    };
    
};










