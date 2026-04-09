import { useState } from "react";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setProgress(0); // reset progress
  };

  const handleUpload = () => {
    if (!file) return alert("Please select a file");

    setUploading(true);
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += 10;

      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setUploading(false);
      }
    }, 300); // speed of upload
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>File Upload</h2>

      <input type="file" onChange={handleFileChange} />

      <br /><br />

      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {/* Progress Bar */}
      {uploading && (
        <div style={styles.progressContainer}>
          <div
            style={{
              ...styles.progressBar,
              width: `${progress}%`
            }}
          ></div>
        </div>
      )}

      {/* Percentage */}
      {uploading && <p>{progress}%</p>}
    </div>
  );
}

const styles = {
  progressContainer: {
    width: "100%",
    height: "20px",
    background: "#eee",
    borderRadius: "10px",
    marginTop: "10px",
    overflow: "hidden"
  },
  progressBar: {
    height: "100%",
    background: "#4CAF50",
    transition: "width 0.3s ease"
  }
};

export default FileUpload;