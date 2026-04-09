import React, {useState} from 'react'
import '../App.css';

function FileUpload() {

    const [file, setFile] = useState(null);
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (e) => {
        setFile(e.target.value);
        setProgress(0) // initial value
    }

    const handleUpload = () => {
        if(!file) return alert("Please select a file");
        
        setUploading(true);
        let currentProgress = 0;

        const interval = setInterval(() => {
            currentProgress += 10;
            setProgress(currentProgress)
            if(currentProgress >= 100) {
                clearInterval(interval)
                setUploading(false)
            }
        }, 500);
    }

  return (
    <div className="App">
      <h1>File Upload</h1>
      <input type="file" onChange = {handleFileChange}/>
      <br /><br />
      <button className="uploadBtn" onClick = {handleUpload} disabled={uploading}>{uploading ? "Uploading ..." : "Upload"}</button>
      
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
      {uploading && <p>{progress}</p>}
    </div>
  )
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

export default FileUpload
