// src/utils/parseResume.js

import * as pdfjsLib from "pdfjs-dist";

// Set worker from CDN
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
/**
 * Extract text from PDF file
 */
export async function extractTextFromPDF(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let fullText = "";

    // Loop through all pages
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const pageText = content.items
        .map((item) => item.str)
        .join(" ");

      fullText += pageText + "\n";
    }

    const cleanedText = fullText.trim();

    // Handle scanned PDFs (no text found)
    if (!cleanedText) {
      throw new Error(
        "Could not read this PDF. It may be a scanned image."
      );
    }

    return cleanedText;
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw error;
  }
}