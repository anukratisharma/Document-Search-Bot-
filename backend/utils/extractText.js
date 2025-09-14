import pdfParse from "pdf-parse";
import * as fs from "fs";
import * as XLSX from "xlsx";
import { Document, Packer } from "docx";
import pptx2json from "pptx2json";

export async function extractTextFromFile(file) {
  try {
    if (file.mimetype === "application/pdf") {
      if (!fs.existsSync(file.path)) {
        return "PDF file not found.";
      }
      const dataBuffer = fs.readFileSync(file.path);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } else if (file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      // You can implement actual docx extraction here if needed
      return "Extracted Word content (mock)";
    } else if (file.mimetype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
      if (!fs.existsSync(file.path)) {
        return "Excel file not found.";
      }
      const workbook = XLSX.readFile(file.path);
      let text = "";
      workbook.SheetNames.forEach(sheet => {
        text += XLSX.utils.sheet_to_csv(workbook.Sheets[sheet]);
      });
      return text;
    } else if (file.mimetype === "application/vnd.openxmlformats-officedocument.presentationml.presentation") {
      if (!fs.existsSync(file.path)) {
        return "PPTX file not found.";
      }
      // Use pptx2json to extract text from pptx
      const slides = await pptx2json(file.path);
      // slides is an array of slide objects, each with a 'text' property
      return slides.map(s => s.text).join("\n");
    }
    return "Unsupported file type";
  } catch (err) {
    return `Error extracting text: ${err.message}`;
  }
}