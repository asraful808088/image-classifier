import os
import json
def get_h5_file(directory: str):
    if not os.path.exists(directory):
        raise FileNotFoundError(f"Directory '{directory}' does not exist.")
    for file in os.listdir(directory):
        if file.endswith(".h5"):
            return file
    return None


def getJsonFile():
    with open('type.json','r') as file:
        jsonFile =  json.load(file)
        return jsonFile['items']