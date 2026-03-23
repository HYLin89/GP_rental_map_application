
const dashboard = document.querySelector('.dashboard');
const selectMetro = document.querySelector('.metro-list');
const checkboxes = document.querySelectorAll('.filter'); 
const clearBtn = document.querySelector('.clear-btn-dash');


const resultDisplay = document.createElement('div');
resultDisplay.className = 'model-1-result font-content';

const rentDisplay = document.createElement('div');
rentDisplay.className = 'model-2-result font-content';

const metros = [
    ['Xinyi', 'Da\'an', 'Songshan', 'Zhongshan', 'Zhongzheng'],
    ['Wenshan', 'Shilin', 'Beitou'],
    ['Neihu', 'Nangang'],
    ['Wanhua', 'Datong']
];

const reg_ary = [
    [0.2801, -0.0094, 0.1327, 0.0962, -0.323, 0.7899, -0.0522, 0.2688, 0, 0.1756, -0.22, 0.1123, -0.2468, 0.1005, -0.0981, -0.2248, 0.1525, -0.1211, -0.1998, 0.3215, 0.3948, 0.9127, 0.4661, 0.4341, -0.0399, -0.2353, -0.376, -0.4391, 0.4651, -0.3957, 0.2865],
    [0.312366855, -0.004614733, -0.387073981, 0.284821811, 0.418335869, 0.817354063, -0.000748102, -0.316105425, 0, -0.017354659, -0.320338322, -0.293023908, 0.18175379, 0.291722312, 0.367367634, -0.774022542, -0.549486535, 0.108364567, 1.051916028, 0.016515549, 0.529915273, -0.030934098, 0.181293373, -0.109588785, -0.230608394, 0.250044695, 0.341655889, 0.351211506, 0.003958877, 0.007750119, 0.206192608],
    [-0.244252567, 0.086361776, 0.289688054, 0.418433333, 0.239131463, -0.247901676, -0.331983937, -0.704467545, 0, -0.089437421, -0.409979349, 0.06733161, 0.387204681, 0.026624908, -0.073134798, -0.095420594, 0.607510917, 0.159735932, -0.772566886, -0.522099751, 0.474852549, 0.024650056, 0.416295492, -0.552723495, 0.487835519, -0.131111818, 0.089722372, -0.33679835, -0.068356097, 0.189214551, -0.550697722],
    [0.123418551, 0.839703978, -0.332849067, -0.194656642, -0.018816201, -0.352431997, 0.013162568, -0.117041288, 0, -0.061106856, -0.126148816, 0.041864486, -0.556130448, 0.11249089, -0.51176369, -0.020664853, 0.139070734, -0.072947116, -0.048852449, -0.306153642, 0.492241975, 0.295980408, 0.49195782, -0.279807118, 0.263913316, 0, 0.799760041, -0.140232649, 0.173848163, 0.425872978, 0.27387165]
];


const rent_pred_items = [
    '近捷運',
    'internet',
    ['fridge','washer','tv','air-con','heater','bed','closet','cable-network','gas','sofa','table-chair','balcony','可開伙'],
    ['elev','parking','近捷運','拎包入住','隨時可遷入'],
    '不可養寵物',
    '租金補貼'];

const rent_pred_ary=[[2.1942,319.1523,7.9617,138.2815,-156.7854,263.0476],
    [8.1089,-41.0259,13.1538,121.7144,-1.9467,17.14020],
    [-9.7767,-204.0434,12.3884,201.0709,-21.7482,-26.8814],
    [-1.5281,110.5164,1.6749,259.1265,-56.172,268.4344]]

document.addEventListener('DOMContentLoaded', () => {

    dashboard.appendChild(resultDisplay);


    dashboard.appendChild(rentDisplay);


    function calculateScore() {

        const district = selectMetro.value;


        let groupIndex = -1;
        for (let i = 0; i < metros.length; i++) {
            if (metros[i].includes(district)) {
                groupIndex = i;
                break;
            }
        }
        if (groupIndex === -1) {
            resultDisplay.innerText = '錯誤：找不到對應區域';
            rentDisplay.innerText = '';
            return;
        }

        const coeffs = reg_ary[groupIndex];
        let totalScore1, finalPercent;

        checkboxes.forEach((cb, index) => {
            if (cb.checked) {
                if (index < coeffs.length) {
                    totalScore1 = Math.E**(coeffs[index]);
                }
            }
        });

        if (typeof totalScore1 == 'number') {
            finalPercent = 100 * (1 + totalScore1)**(-1);
        } else {
            finalPercent = 0;
        }

        if (finalPercent < 0) finalPercent = 0;
        resultDisplay.innerHTML = `您的選擇在該地區大概有<b> ${finalPercent.toFixed(2)}% </b>的無殼蝸牛和您有相同需求`;

        const coeffs2 = rent_pred_ary[groupIndex];
        let totalScore2 = 0;

        checkboxes.forEach(cb => {
            if (cb.checked) {
                const val = cb.value;
                // 比對 rent_pred_items 的結構
                rent_pred_items.forEach((item, itemIdx) => {
                    if (Array.isArray(item)) {
                        if (item.includes(val)) {
                            totalScore2 += coeffs2[itemIdx];
                        }
                    } else {
                        if (item === val) {
                            totalScore2 += coeffs2[itemIdx];
                        }
                    }
                });
            }
        });

        const finalRent = totalScore2 < 0 ? 0 : totalScore2;
        rentDisplay.innerHTML = `根據您的選擇以及期望，你可能會需要每坪多準備<b> ${finalRent.toFixed(2)} 元</b>的預算`;
    }

    selectMetro.addEventListener('change', calculateScore);
    checkboxes.forEach(cb => {
        cb.addEventListener('change', calculateScore);
    });

    clearBtn.addEventListener('click', () => {
        checkboxes.forEach(cb => cb.checked = false);
        calculateScore();
    });

    calculateScore();
});


