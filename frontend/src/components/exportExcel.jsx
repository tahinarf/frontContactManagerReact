


import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export function exportExcel(data) {
  // 1) Créer une nouvelle workbook
  const wb = XLSX.utils.book_new();
  // 2) Convertir les données JSON en worksheet
  const ws = XLSX.utils.json_to_sheet(data);
  // 3) Ajouter la worksheet à la workbook
  XLSX.utils.book_append_sheet(wb, ws, "Contacts");

  // 4) Générer le fichier
  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });

  // 5) Créer un blob + déclencher le téléchargement
  const blob = new Blob([wbout], { type: "application/octet-stream" });
  saveAs(blob, "contacts.xlsx");
}

