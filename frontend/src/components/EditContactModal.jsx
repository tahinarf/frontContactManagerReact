import { useState, useEffect } from "react";
import api from "../api";

export default function EditContactModal({ contact, onUpdated }) {
  // Form “vide” par défaut
  const [form, setForm] = useState({ id: "", name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (contact) {
      // Quand contact change, remplir le formulaire
      setForm({
        id: contact.id || "",
        name: contact.name || "",
        email: contact.email || "",
        phone: contact.phone || "",
      });
      setError("");
    }
  }, [contact]);

  const validate = () => {
    if (!form.name || !form.email || !form.phone)
      return "Champs requis";
    if (!form.email.includes("@"))
      return "Email invalide";
    if (isNaN(form.phone.replace(/ /g, "")))
      return "Téléphone invalide";
    return "";
  };

  const save = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    api.put("contact_api.php", form)
      .then(res => {
        if (res.data.error) {
          setError(res.data.error);
          return;
        }
        onUpdated(null); // ferme le modal
      })
      .catch(err => {
        console.error(err);
        setError("Erreur serveur");
      });
  };

  // Si pas de contact sélectionné, ne rien afficher
  if (!contact) return null;

  return (
    <div className="modal show d-block" style={{ background: "#0005" }}>
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5>Modifier Contact</h5>
          </div>

          <div className="modal-body">
            {error && <div className="alert alert-danger">{error}</div>}

            <input
              className="form-control mb-2"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="form-control mb-2"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <input
              className="form-control mb-2"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />

            <input type="file" className="form-control mb-2"
            onChange={e => setForm({ ...form, avatarFile: e.target.files[0] })} />

          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={() => onUpdated(null)}>Fermer</button>
            <button className="btn btn-primary" onClick={save}>Enregistrer</button>
          </div>

        </div>
      </div>
    </div>
  );
}
