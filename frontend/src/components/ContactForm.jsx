/*import { useState } from "react";
import api from "../api";

export default function ContactForm({ onAdded }) {

  // Champs du formulaire
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  // Avatar
  const [avatar, setAvatar] = useState(null);

  // Message d’erreur
  const [error, setError] = useState("");

  // Validation côté React
  const validate = () => {
    if (!form.name || !form.email || !form.phone)
      return "Tous les champs sont obligatoires";

    if (!form.email.includes("@"))
      return "Email invalide";

    if (isNaN(form.phone.replace(/ /g, "")))
      return "Téléphone invalide";

    return "";
  };

  const submit = (e) => {
    e.preventDefault();

    const err = validate();
    if (err) return setError(err);

    // FormData pour envoyer avatar + texte
    const f = new FormData();
    f.append("name", form.name);
    f.append("email", form.email);
    f.append("phone", form.phone);
    if (avatar) f.append("avatar", avatar);

    api.post("contact_api.php", f).then(res => {
      if (res.data.error) return setError(res.data.error);

      setError("");
      onAdded();
    });
  };

  return (
    <form onSubmit={submit} className="mb-4">

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col">
          <input className="form-control" placeholder="Nom"
            onChange={e=>setForm({...form,name:e.target.value})} />
        </div>

        <div className="col">
          <input className="form-control" placeholder="Email"
            onChange={e=>setForm({...form,email:e.target.value})} />
        </div>

        <div className="col">
          <input className="form-control" placeholder="Téléphone"
            onChange={e=>setForm({...form,phone:e.target.value})} />
        </div>

        <div className="col">
          <input type="file" className="form-control"
            onChange={e=>setAvatar(e.target.files[0])} />
        </div>
      </div>

      <button className="btn btn-success mt-3">Ajouter</button>
    </form>
  );
}*/





import { useState } from "react";
import api from "../api";

export default function ContactForm({ onAdded }) {

  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState("");

  // Validation simple côté client
  const validate = () => {
    if (!form.name || !form.email || !form.phone)
      return "Tous les champs sont obligatoires";

    if (!/\S+@\S+\.\S+/.test(form.email))
      return "Email invalide";

    if (!/^[0-9 +]+$/.test(form.phone))
      return "Téléphone invalide";

    return "";
  };

  const submit = async (e) => {
    e.preventDefault();

    const err = validate();
    if (err) return setError(err);

    const f = new FormData();
    f.append("name", form.name);
    f.append("email", form.email);
    f.append("phone", form.phone);
    if (avatar) f.append("avatar", avatar);

    try {
      const res = await api.post("contact_api.php", f, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      if (res.data.error) {
        setError(res.data.error);
        return;
      }

      // Reset
      setForm({ name: "", email: "", phone: "" });
      setAvatar(null);
      setError("");

      onAdded(); // recharge la liste

    } catch (err) {
      console.error(err);
      setError("Erreur serveur lors de l’envoi du formulaire");
    }
  };



  return (
    <form onSubmit={submit} className="mb-4">

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col">
          <input
            value={form.name}
            className="form-control"
            placeholder="Nom"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="col">
          <input
            value={form.email}
            className="form-control"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="col">
          <input
            value={form.phone}
            className="form-control"
            placeholder="Téléphone"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="col">
          <input
            type="file"
            className="form-control"
            onChange={(e) => setAvatar(e.target.files[0])}
          />
        </div>
      </div>

      <button className="btn btn-success mt-3">Ajouter</button>
    </form>
  );
}


