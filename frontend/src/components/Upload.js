import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Upload() {
  const { user } = useContext(AuthContext);
  const [file, setFile] = useState(null);

const uploadFile = async () => {

  console.log("yesssssssssssssssss");
  try {
    const formData = new FormData();
    formData.append("file", file);
    const data = await axios.post("http://localhost:5000/api/docs/upload", formData, {
      headers: { Authorization: user.token }
    });
    console.log(data);
    console.log("File uploaded");
  } catch (error) {
    console.error("Upload failed:", error.response?.data || error.message);
  }
};

  if (user?.role !== "admin") return null;

  return (
    <div>
      <h2>Upload Document</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={uploadFile}>Upload</button>
    </div>
  );
}