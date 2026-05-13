import { useState } from "react";
import API from "../api/axios";

const DatasetUpload = () => {

  const [file, setFile] = useState(null);

  const handleUpload = async () => {

    const formData = new FormData();

    formData.append("file", file);

    try {

      await API.post(
        "/dataset/upload",
        formData
      );

      alert("Dataset Uploaded");

    } catch (error) {

      alert("Upload Failed");
    }
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Upload Dataset
      </h1>

      <div className="bg-white p-6 shadow rounded w-1/2">

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-5"
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Upload
        </button>

      </div>

    </div>
  );
};

export default DatasetUpload;