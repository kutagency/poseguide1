import React, { useRef, useState } from "react";

export default function App() {
  const videoRef = useRef(null);
  const [error, setError] = useState("");

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      videoRef.current.onloadedmetadata = async () => {
        try {
          await videoRef.current.play();
        } catch {
          setError("Tap button again to enable camera");
        }
      };
    } catch {
      setError("Camera access failed");
    }
  };

  return (
    <div style={{padding:20,color:"white",background:"#000",height:"100vh"}}>
      <h2>PoseGuide Demo</h2>
      <button onClick={startCamera}>Enable Camera</button>
      <div style={{marginTop:20}}>
        <video ref={videoRef} autoPlay playsInline muted style={{width:"100%",borderRadius:12}} />
      </div>
      <p>{error}</p>
    </div>
  );
}