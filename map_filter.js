import { markerList } from "./addmarker.js";
import { map } from "./mapinit.js";

const filterToggle=document.querySelector('.filter-toggle');

export function updateMap(){
    try{
        let checkedCates=Array.from(document.querySelectorAll('.filter:checked')).map(function(ele){
            return ele.getAttribute('value')
        });
        markerList.forEach(function(mkr){
            function isTagIN(tag){
                return checkedCates.includes(tag)
            };
            let markerTest
            if (filterToggle.checked){
                markerTest=mkr.customtags.some(isTagIN);  
            }else{
                const sliceInd=mkr.customtags.indexOf('query')
                markerTest=mkr.customtags.slice(0,sliceInd).every(isTagIN);

            };
            if (markerTest){
                mkr.addTo(map);
            }else{
                map.removeLayer(mkr);
            };
        });

        
    }catch(error){
        console.log(error)
    }
};