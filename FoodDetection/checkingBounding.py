from ultralytics import YOLO

model = YOLO("/Users/edi/Desktop/ProjectCarbs/runs/detect/train-10/weights/best.pt")

results = model("/Users/edi/Desktop/ProjectCarbs/TestPhotos/Test1.jpg")

results[0].show()