import json
import os
import shutil

def clear_directory(path):
    if not os.path.exists(path):
        return
    for item in os.listdir(path):
        item_path = os.path.join(path, item)
        try:
            if os.path.isfile(item_path) or os.path.islink(item_path):
                os.remove(item_path)  
            elif os.path.isdir(item_path):
                shutil.rmtree(item_path) 
        except Exception as e:
            pass


        
def injectType(items=[]):
    with open('type.json','r') as file:
        jsondata = json.load(file)
    jsondata['items'] = items
    with open('type.json', 'w') as file:
        json.dump(jsondata, file, indent=4)
    
