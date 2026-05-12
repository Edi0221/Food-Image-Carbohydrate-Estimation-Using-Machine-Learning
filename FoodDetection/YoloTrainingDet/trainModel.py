import ultralytics
from ultralytics import YOLO
import os

if __name__ == "__main__":

    script_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(script_dir, "data.yaml")

    model = YOLO("yolo26l.yaml")

    model.train(data = data_path, epochs = 300, device = 0)