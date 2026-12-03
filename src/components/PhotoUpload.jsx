import { useRef } from "react";
import { Camera, Upload } from "lucide-react";

function PhotoUpload({ onChange }) {
  const cameraRef = useRef(null);
  const fileRef = useRef(null);

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      margin: "15px 0"
    }}>
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onChange}
        hidden
      />

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={onChange}
        hidden
      />

      <button
        type="button"
        className="session-option"
        onClick={() => cameraRef.current.click()}
        style={{ flex: "1 1 140px" }}
      >
        <Camera size={22} />
        {" "}Take Photo
      </button>

      <button
        type="button"
        className="session-option"
        onClick={() => fileRef.current.click()}
        style={{ flex: "1 1 140px" }}
      >
        <Upload size={22} />
        {" "}Upload Photo
      </button>
    </div>
  );
}

export default PhotoUpload;