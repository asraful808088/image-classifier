from fastapi import FastAPI,File, UploadFile, Form, status
from fastapi.responses import JSONResponse
from utils.reset_type import injectType,clear_directory
from utils.get_file import get_h5_file,getJsonFile
from fastapi.middleware.cors import CORSMiddleware
from operation import getResult
import os
import json
import shutil
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"start": "run fast api"}

@app.post("/uploadimage")
def upload_image_item(file: UploadFile = File(...)):
    if file.filename.endswith('.png') or  file.filename.endswith('.jpg') or  file.filename.endswith('.jpeg'):
         result  = get_h5_file('model')
         result2 =  getJsonFile()
         if result == None or len(result2) == 0:
              return JSONResponse(
              status_code=status.HTTP_400_BAD_REQUEST,
              content={"error": 'invalid file extensions'})
         else:
              os.makedirs("test_images", exist_ok=True)
              file_path = os.path.join("test_images", file.filename)
              with open(file_path, "wb") as buffer:
                    shutil.copyfileobj(file.file, buffer)
              final_result = getResult(result2,result,file.filename)
              clear_directory('test_images') 
              return {"success":True,"item_name":final_result}
    else: 
        return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={"error": 'invalid file extensions'})


@app.post("/uploadmodel")
def upload_model_item(file: UploadFile = File(...)):
    if file.filename.endswith('.h5'):
         clear_directory('model') 
         os.makedirs("model", exist_ok=True)
         file_path = os.path.join("model", file.filename)
         with open(file_path, "wb") as buffer:
               shutil.copyfileobj(file.file, buffer)
         return {"success":True,'model':file.filename}
    elif file.filename.endswith('.json'):
        os.makedirs("model", exist_ok=True)
        file_path = os.path.join("model", file.filename)
        with open(file_path, "wb") as buffer:
               shutil.copyfileobj(file.file, buffer)
        with open(file_path, "r") as files:
               jsonStr = json.load(files)
        try:
             injectType(jsonStr['food'])
        except:
             return JSONResponse(status_code=status.HTTP_400_BAD_REQUEST,content={"error": 'invalid file extensions'})
        model_11  = get_h5_file('model')
        result222 =  getJsonFile()
        return {"success":True,'model':model_11,"items":result222}
    else:
        return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={"error": 'invalid file extensions'})
 



@app.delete("/delete")
def delete_item():
    injectType()
    clear_directory('model')
    return {"success":True}



@app.get("/getInfo")
def read_item():
    result  = get_h5_file('model')
    if result:
        result2 =  getJsonFile()
        if len(result2) == 0:
            return  {"success":True,"model":result}
        return {"success":True,"model":result,"items":result2}
    else:
        return {"success":True}