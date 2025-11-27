/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

*/

import { useState, useEffect } from "react";
import api from "./api";
import ContactForm from "./components/ContactForm";
import AdvancedTable from "./components/AdvancedTable";
import EditContactModal from "./components/EditContactModal";
import { exportExcel } from "./components/exportExcel";
import { exportPDF } from "./components/exportPDF";

//import exportPDF from "./components/exportPDF.jsx";

function App() {

  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);

  // Chargement des contacts depuis backend
  const loadContacts = () => {
    api.get("contact_api.php").then(res => setContacts(res.data));
  };

  useEffect(() => loadContacts(), []);

  // Suppression d’un contact
  const deleteContact = (id) => {
    if (!window.confirm("Confirmer suppression ?")) return;
    api.delete(`contact_api.php?id=${id}`).then(() => loadContacts());
  };

  return (
    <div className="container mt-4">
      <h2>Gestion des Contacts</h2>

      {/* Formulaire ajout */}
      <ContactForm onAdded={loadContacts} />

      {/* Export Excel / PDF */}
      <div className="mb-2">
        <button className="btn btn-success me-2" onClick={()=>exportExcel(contacts)}>Export Excel</button>
        <button className="btn btn-danger" onClick={()=>exportPDF(contacts)}>Export PDF</button>
      </div>

      {/* Tableau avancé */}
      <AdvancedTable
        data={contacts}
        onEdit={setSelectedContact}
        onDelete={deleteContact}
      />

      {/* Modal édition */}
      <EditContactModal
        contact={selectedContact}
        onUpdated={() => { setSelectedContact(null); loadContacts(); }}
      />
    </div>
  );
}

export default App;

