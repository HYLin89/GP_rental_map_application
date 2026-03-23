import pandas as pd
import json
import os 

os.chdir(r'C:\Users\User\Documents\pra\project\Mapleaflet\src')
def transform_JSON():
    #read xlsx
    data=pd.read_excel("houseEXL_591.xlsx")
    #to json file, loaded into python
    data.to_json('houseInfo.json',index=False,orient='records',force_ascii=False)
    with open('houseInfo.json','r',encoding='utf-8') as f:
        dataJ=json.load(f)

    newJSON=[]
    #filter duplicates
    for i in dataJ:
        if (i in newJSON):
            continue
        newJSON.append(i)
    #save as new json
    renew=json.dumps(newJSON, ensure_ascii=False)
    with open('houseInfo.json','w+',encoding='utf-8') as f:
        f.write(renew)


transform_JSON()

