
import os
from selenium import webdriver
from selenium.webdriver.chrome.options import Options as ChromeOptions   #20230623新增
from selenium.webdriver.chrome.options import Options
from bs4 import BeautifulSoup
from datetime import datetime, timedelta
import time
import pandas as pd
import numpy as np
from math import e

from selenium.webdriver.common.proxy import Proxy, ProxyType
from selenium import webdriver

import re
from selenium.webdriver.common.by import By
import houseInfo
import toJSON


os.chdir(r"C:\Users\Hylin\Desktop\0120_pj")

chrome_options = Options()

chrome_options.add_experimental_option("detach", True)

chrome_options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36")

chrome_options.add_experimental_option("excludeSwitches", ["enable-automation"])
chrome_options.add_experimental_option('useAutomationExtension', False)

chrome_options.add_argument("--disable-blink-features=AutomationControlled")

chrome_options.add_argument("--incognito")

chrome_options.add_argument("--window-size=1280,800")



browser = webdriver.Chrome(options=chrome_options)


browser.execute_cdp_cmd("Page.addScriptToEvaluateOnNewDocument", {
    "source": """
        Object.defineProperty(navigator, 'webdriver', {
            get: () => undefined
        });
    """
})


# df=pd.DataFrame(columns=['標題','url','類型','坪數','價格','聯絡人','行政區','地址','緯度','經度','購物中心(個)','餐廳(個)','國小(所)','國中(所)','大學(所)','房屋守則','目標客群：女','目標客群：男','可寵物','冰箱','洗衣機','電視','冷氣','熱水器','床','衣櫃','第四台','網路','天然瓦斯','沙發','桌椅','陽台','電梯','車位','標籤'])
df=pd.DataFrame(columns=['標題','url','類型','坪數','價格','聯絡人','行政區','地址','緯度','經度','房屋守則','優點','購物中心數','餐廳數','國小數','國中數','大學數','標籤','預測成交率','預測租金'])
url=f'https://rent.591.com.tw/list?region=1&sort=posttime_desc'
browser.get(url)
browser.implicitly_wait(20) 
pg=1
x=0
titles=[]
#metro_seps
metros=[['信義區','大安區','松山區','中山區','中正區'],['文山區','士林區','北投區'],['內湖區','南港區'],['萬華區','大同區']]

#regression
reg_ary=[[0.2801,-0.0094,0.1327,0.0962,-0.323,0.7899,-0.0522,0.2688,0,0.1756,-0.22,0.1123,-0.2468,0.1005,-0.0981,-0.2248,0.1525,-0.1211,-0.1998,0.3215,0.3948,0.9127,0.4661,0.4341,-0.0399,-0.2353,-0.376,-0.4391,0.4651,-0.3957,0.2865],
         [0.312366855,-0.004614733,-0.387073981,0.284821811,0.418335869,0.817354063,-0.000748102,-0.316105425,0,-0.017354659,-0.320338322,-0.293023908,0.18175379,0.291722312,0.367367634,-0.774022542,-0.549486535,0.108364567,1.051916028,0.016515549,0.529915273,-0.030934098,0.181293373,-0.109588785,-0.230608394,0.250044695,0.341655889,0.351211506,0.003958877,0.007750119,0.206192608],
         [-0.244252567,0.086361776,0.289688054,0.418433333,0.239131463,-0.247901676,-0.331983937,-0.704467545,0,-0.089437421,-0.409979349,0.06733161,0.387204681,0.026624908,-0.073134798,-0.095420594,0.607510917,0.159735932,-0.772566886,-0.522099751,0.474852549,0.024650056,0.416295492,-0.552723495,0.487835519,-0.131111818,0.089722372,-0.33679835,-0.068356097,0.189214551,-0.550697722],
         [0.123418551,0.839703978,-0.332849067,-0.194656642,-0.018816201,-0.352431997,0.013162568,-0.117041288,0,-0.061106856,-0.126148816,0.041864486,-0.556130448,0.11249089,-0.51176369,-0.020664853,0.139070734,-0.072947116,-0.048852449,-0.306153642,0.492241975,0.295980408,0.49195782,-0.279807118,0.263913316,0,0.799760041,-0.140232649,0.173848163,0.425872978,0.27387165]]

reg_ref_facility=['fridge','washer','tv','air-con','heater','bed','closet','cable-network','internet','gas','sofa','table-chair','balcony','elev','parking','可報稅','可開伙','短租','入籍','近商圈','近捷運','新上架','押一付一','租'and'補','高齡友善','社會住宅','屋主直租','免管理費','拎包入住','隨時入住']
#rent_model
diff_ary=[[1628.9976,-0.1625,2.1942,-4.1147,319.1523,7.9617,138.2815,-156.7854,263.0476],
          [1418.1801,-18.4742,8.1089,-2.1023,-41.0259,13.1538,121.7144,-1.9467,17.1402],
          [1938.8559,-30.259,-9.7767,13.4585,-204.0434,12.3884,201.0709,-21.7482,-26.8814],
          [1690.3783,-27.7565,-1.5281,-0.6269,110.5164,1.6749,259.1265,-56.172,268.4344]]
diff_ref_facility=[['fridge','washer','tv','air-con','heater','bed','closet','cable-network','internet','gas','sofa','table-chair','balcony','elev','parking'],['可開伙','近捷運','拎包入住','隨時入住']]
while x<=1001:
    

    time.sleep(1)
    if (pg>1):
        browser.execute_script("window.scrollTo(0,document.body.scrollHeight*0.9);") 
        browser.implicitly_wait(5)
        try:
            browser.find_element(By.XPATH,f'/html/body/div[1]/div[4]/div[3]/main/div[34]/div/ul/li[{pg}]/a').click()
            browser.implicitly_wait(5)
        except:
            break
    


    html_source=browser.page_source  
    soup=BeautifulSoup(html_source,"lxml")
    area1=soup.find("div",class_="list-wrapper")
    area2=area1.find_all("div",class_='item')

    
    if (pg<9):
        pg+=1
    else:
        pg=9

    for k in area2:
        
        date=k.find('div',class_='item-info-txt role-name ml-2px mt-2px mb-8px').find('span',class_='line').text
        if ('天' in date):
            datePass=int(re.split('天',date)[0])
            if (datePass>7):
                continue  

        title=k.find('div',class_='item-info-title').text
        title=re.sub(r'\W','',title)
        if (title not in titles):
            titles.append(title)
        else:
            continue
        tagstemp=k.find('div',class_='item-info-tag').find_all('span',class_='tag')
        tags=''
        for j in range(len(tagstemp)):
            if (j!=len(tagstemp)-1):
                tags+=tagstemp[j].text+'/'
            else:
                tags+=tagstemp[j].text
        prices=re.sub(r'元\/月','',k.find('div',class_='item-info-price').text)
        types=k.find_all('div',class_='item-info-txt')[0].find('span').text
        typeFilter=['車位','其他']
        if (types in typeFilter):
            continue
        areas=re.sub(r'坪','',k.find_all('div',class_='item-info-txt')[0].find('div',class_='inline-flex-row').text)
        loc=k.find_all('div',class_='item-info-txt')[1].find('div',class_='inline-flex-row').text
        metro=loc.split('-')[0]
        people=k.find('div',class_='item-info-txt role-name ml-2px mt-2px mb-8px').find('span').text
        url=k.find('div',class_='item-info-title').find('a',class_='link v-middle')['href']
        info=houseInfo.findInfo(url)
        if (info==['']*9):
            continue
        
        #regression-calculation
        for i in range(len(metros)):
            if (metro in metros[i]):
                regs=1
                for j in range(len(reg_ref_facility)):
                    if (reg_ref_facility[j] in info[3] or reg_ref_facility[j] in tags or reg_ref_facility[j] in title):
                        if (j==0 and ('not-pet' not in info[3])):
                            regs*=e**-(reg_ary[i][j])
                        else:
                            regs*=e**-(reg_ary[i][j])
                break
        #rental-model-prediction
        for i in range(len(metros)):
            if (metro in metros[i]):
                rent_prd=diff_ary[i][0]+float(areas)*diff_ary[i][1]+(int(info[4])+int(info[5]))*diff_ary[i][2]+(int(info[6])+int(info[7])+int(info[8]))*diff_ary[i][3]
                for j in diff_ref_facility[0]:
                    if (j in info[3]):
                        if (j=='internet'):
                            rent_prd+=diff_ary[i][4]
                        else:
                            rent_prd+=diff_ary[i][5]
                for j in diff_ref_facility[1]:
                    if (j=='可開伙' and j in tags):
                        rent_prd+=diff_ary[i][5]
                    elif (j in tags):
                        rent_prd+=diff_ary[i][6]
                if ('no-pet' not in info[3]):
                    rent_prd+=diff_ary[i][7]
                if (('租'and'補') in tags or ('租'and'補') in title):
                    rent_prd+=diff_ary[i][8]
                
                    

            

        df.loc[x]=[title,url,types,areas,prices,people,metro,loc]+info+[tags,(1+regs)**-1,rent_prd*float(areas)]
        x+=1
        
    

browser.close() #關閉虛擬瀏覽器

writer=pd.ExcelWriter("houseINFO_591.xlsx",engine='xlsxwriter')#轉換為excel檔
df.to_excel(writer,sheet_name="info",index=False) #寫入檔案內加入工作表名稱並關閉索引
writer.close() #關閉檔案

toJSON.back_prepare_JSON(df)
