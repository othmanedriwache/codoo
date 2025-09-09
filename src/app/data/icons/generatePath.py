import os
import json

cars = []

def path_to_dict(path,oldPath):
    d = {}
    if os.path.isdir(path):
        if os.path.basename(path) != '.':
            oldPath +=  '/' + os.path.basename(path)
        d['children'] = [path_to_dict(os.path.join(path,x),oldPath) for x in os.listdir\
(path)]
    else:
         if(os.path.splitext(path)[1][1:].strip().lower() == 'svg'):
            cars.append(
            dict(
            path=oldPath + '/' +  os.path.basename(path) ,
             name=(os.path.splitext(os.path.basename(path))[0])))
    return d

path_to_dict('../../../assets/icons','')
with open('data.json', 'w', encoding='utf-8') as f:
    json.dump(cars, f, ensure_ascii=False, indent=4)
