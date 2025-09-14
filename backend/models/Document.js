import mongoose from "mongoose";

  const documentSchema = new mongoose.Schema({
    name: String,
    content: String,
    uploadedBy: String
  });

  export default mongoose.model("Document", documentSchema);