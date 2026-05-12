from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from ultralytics import YOLO
import csv
from pydantic import BaseModel
from transformers import pipeline

app = FastAPI()

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

model = YOLO("/Users/edi/Desktop/ProjectCarbs/runs/detect/train-10/weights/best.pt")
pipe = pipeline("image-classification", model="nateraw/food")

carbs = {}

for num in range(1, 6):
    filepath = f"/Users/edi/Desktop/ProjectCarbs/FoodDetection/CSV_Files/FOOD-DATA-GROUP{num}.csv"
    with open(filepath, "r") as f:
        reader = csv.DictReader(f)
        for row in reader:
            foodName = row["food"].lower()
            carbs[foodName] = float(row["Carbohydrates"])

@app.post("/analyzeImage")
async def analyzeImage(file: UploadFile):
    uploadedImage = Image.open(file.file)

    results = model(uploadedImage)

    itemsDetected = []

    for result in results:
        theBoxes = result.boxes

        for box in theBoxes:
            ID = int(box.cls[0])
            name = model.names[ID]
            conf = float(box.conf[0])

            CarbsForFoods = 0
            foundName = name.lower().strip()
            for theName in carbs:
                if theName in foundName or foundName in theName:
                    CarbsForFoods = carbs[theName]

            itemsDetected.append({
                "foodName": name,
                "carbs": CarbsForFoods,
                "confidence": conf
            })

    if len(itemsDetected) == 0:
        results1 = pipe(uploadedImage)

        for items in results1:
            foodName = items["label"].replace("_", " ").title()
            confidence = items["score"]

            if confidence >= .00001:
                CarbsForFoods = 0
                foundName = foodName.lower().strip()
                for theName in carbs:
                    if theName in foundName or foundName in theName:
                        CarbsForFoods = carbs[theName]
            
                itemsDetected.append({
                    "foodName": foodName,
                    "carbs": CarbsForFoods,
                    "confidence": confidence
                })

        return {"items": itemsDetected, "modelUsed": "Cloud"}
        
    
    print(itemsDetected)

    return {"items": itemsDetected, "modelUsed": "Local"}


class RecipeInfo(BaseModel):
    servings: int
    ingredients: str
    recipeName: str

@app.post("/analyzeRecipe")
async def analyzeRecipe(recipeInfo: RecipeInfo):
    ingredients = recipeInfo.ingredients.strip().split("\n")
    totalCarbs = 0

    for ingredient in ingredients:
        ing = ingredient.lower().strip()
        for name in carbs:
            if name in ing or ing in name:
                totalCarbs += carbs[name]
                break

    carbsPerServing = totalCarbs/recipeInfo.servings

    return {"carbs": carbsPerServing}