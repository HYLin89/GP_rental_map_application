import {init} from './mapinit.js';
import * as markerFile from './addmarker.js';
import data from './houseinfo.json' with {type:'json'};
import { updateMap } from './map_filter.js';
init()


function  CPvisual(prob,predict_rent,actual_rent){
    let mkurl;
    actual_rent=actual_rent.replace(',','')
    if ((parseFloat(actual_rent)-predict_rent)<-5000){
        if (prob>=0.97){
            mkurl='./marker/extreme_exp_housemarker.png';
        }else{
            mkurl='./marker/extreme_nor_housemarker.png';
        };
    }else if ((parseFloat(actual_rent)-predict_rent)<-2000 && (parseFloat(actual_rent)-predict_rent)>=-5000){
        if (prob>=0.97){
            mkurl='./marker/good_exp_housemarker.png';
        }else{
            mkurl='./marker/good_nor_housemarker.png';
        };

    }else if ((parseFloat(actual_rent)-predict_rent)>5000 ){
        
        if (prob>=0.97){
            mkurl='./marker/high_exp_housemarker.png';
        }else{
            mkurl='./marker/high_nor_housemarker.png';
        };
    }else {
        if (prob>=0.97){
            mkurl='./marker/med_exp_housemarker.png';
        }else{
            mkurl='./marker/med_nor_housemarker.png';
        };
    };
    const costIcon=L.icon({
        iconUrl: mkurl,
        iconSize: [32,46],
        shadowUrl:'./housemarker_shadow.png',
        shadowSize: [35,50],
        shadowAnchor: [5,12],
        popupAnchor: [0,-7.5]
    });
    return costIcon
};

const metroIcon=L.icon({
    iconUrl: './metro_icon.png',
    iconSize: [32,48],
    shadowUrl:'./metro_icon_shadow.png',
    shadowSize: [35,50],
    shadowAnchor: [12,27],
    popupAnchor: [0,-7.5]
});

const filter=document.querySelectorAll('.filter');
const reset=document.querySelector('.reset-btn');
const clear=document.querySelector('.clear-btn');
const filterToggle=document.querySelector('.filter-toggle');

//interactive button
reset.addEventListener("click",function(e){
    filter.forEach(function(filter){
        filter.checked=true;
    });
    updateMap();
});

clear.addEventListener("click",function(e){
    filter.forEach(function(filter){
        filter.checked=false;
    });
    updateMap();
});


filter.forEach(function(filter){
    filter.addEventListener('change',updateMap);
});
    
filterToggle.addEventListener('change',updateMap);


/*----------------------------------*/
//metro info
axios.get('https://data.taipei/api/v1/dataset/307a7f61-e302-4108-a817-877ccbfca7c1?scope=resourceAquire&limit=1000')
.then((response) => {
    let metro_raw=response.data['result']['results'];
    for (let i=0;i<metro_raw.length;i++){
        let newMarker=markerFile.marker_new(parseFloat(metro_raw[i]['緯度']),parseFloat(metro_raw[i]['經度']),metro_raw[i]['出入口名稱'],metroIcon,[]);
    };
})
.catch((error) => {
    console.log(error);
});

//house icon
function marker_init(){
    for (let i=0;i<1002;i++){
        
        const latlng=markerFile.latlng_to_XY(data[i]['緯度'],data[i]['經度']);
        let newMarker=markerFile.marker_new(latlng[0],latlng[1],data[i]['類型'], CPvisual(data[i]['預測成交率'],data[i]['預測租金'],data[i]['價格']),[data[i]['url'],data[i]['坪數'],data[i]['價格'],data[i]['房屋守則'],data[i]['標籤']],data[i]['優點']);

    };
};
    
marker_init();
/*------------------------------------------------------*/



document.addEventListener('DOMContentLoaded', () => {
    const simpleArea = document.querySelector('.simple.map-option-area');
    const dashboardArea = document.querySelector('.dashboard.map-option-area');
    const toDashboardBtns = document.querySelectorAll('.todashboard');

    dashboardArea.style.display = 'none';

    // 2. 切換邏輯函式
    toDashboardBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isSimpleVisible = window.getComputedStyle(simpleArea).display !== 'none';

            if (isSimpleVisible) {
                const simpleCheckboxes = simpleArea.querySelectorAll('.filter');
                simpleCheckboxes.forEach(cb => cb.checked = false);

                filterToggle.checked = true;
                filterToggle.disabled = true;

                simpleArea.style.display = 'none';
                dashboardArea.style.display = 'block';
            } else {
                const dashboardCheckboxes = dashboardArea.querySelectorAll('.filter');
                dashboardCheckboxes.forEach(cb => cb.checked = false);

                filterToggle.disabled = false;

                dashboardArea.style.display = 'none';
                simpleArea.style.display = 'block';
            }
        });
    });
});
