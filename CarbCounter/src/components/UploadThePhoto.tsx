import { useState, type ChangeEvent } from "react";

interface Props {
  onUpload: (file: File) => void;
}

const UploadThePhoto = ({ onUpload }: Props) => {
  const [image, setImage] = useState("");

  const imageChange = (event: ChangeEvent<HTMLInputElement>) => {
    //Struggled to figure this part out so had Claude help
    const files = event.target.files;
    if (files && files.length > 0) {
      setImage(URL.createObjectURL(files[0]));
      onUpload(files[0]);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        className="form-control mb-2 mt-2"
        onChange={imageChange}
        style={{
          width: "475px",
          height: "auto",
        }}
      />

      <div
        className="rounded border d-flex align-items-center justify-content-center"
        style={{
          width: "475px",
          height: "475px",
        }}
      >
        {image && (
          <img
            src={image}
            alt="Photo"
            className="img-fluid rounded"
            style={{
              width: "450px",
              height: "450px",
              objectFit: "contain",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default UploadThePhoto;
