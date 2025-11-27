import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

export function exportPDF(data) {
  const doc = new jsPDF();

  autoTable(doc, {
    head: [["ID", "Nom", "Email", "Téléphone"]],
    body: data.map(c => [c.id, c.name, c.email, c.phone]),
  });

  doc.save("contacts.pdf");
}
/*

import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
export default function exportPDF(data) {

async function exportPDFWithAvatars(data) {
  const doc = new jsPDF();

  const rows = [];
  for (const c of data) {
    let imgData = null;
    if (c.avatar) {
      // charger l'image, la convertir en base64
      const response = await fetch(`http://localhost/innov2/backContactManager/uploads/${c.avatar}`);
      const blob = await response.blob();
      imgData = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target.result);
        reader.readAsDataURL(blob);
      });
    }

    rows.push([
      c.id,
      imgData,     // contiendra Base64 ou null
      c.name,
      c.email,
      c.phone
    ]);
  }

  // créer table sans avatar
  autoTable(doc, {
    head: [["ID","Avatar","Nom","Email","Téléphone"]],
    body: rows.map(r => r.map(cell => (cell && typeof cell === "string" && cell.startsWith("data:image")) ? "" : cell)),
    didDrawCell: (data) => {
      // si la colonne avatar et image présente, ajouter l'image
      if (data.column.index === 1 && rows[data.row.index][1]) {
        doc.addImage(rows[data.row.index][1], 'PNG',
          data.cell.x + 2, data.cell.y + 2,
          12, 12);  // ajuster la taille selon besoin
      }
    }
  });

  doc.save("contacts.pdf");
}}
*/
