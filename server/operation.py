from keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np

def getResult(content_type,modelname,image_name):
    model = load_model(f"./model/{modelname}")
    img = image.load_img(f"./test_images/{image_name}", target_size=(256,256))
    img_array = image.img_to_array(img)
    img_array = img_array / 255.0            
    img_array = np.expand_dims(img_array, axis=0)  
    pred = model.predict(img_array)
    pred_class = np.argmax(pred, axis=1)
    return content_type[pred_class[0]]