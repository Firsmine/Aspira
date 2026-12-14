import { useEffect, useState } from "react";

import api from "../../services/api";

import type { Category } from "../../types/category";
import type { AspirationPayload, IdentityType } from "../../types/aspiration";
import { submitAspiration } from "../../services/aspirationServices";

function SubmitAspirationPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [form, setForm] = useState<AspirationPayload>({
    category_id: 0,
    title: "",
    description: "",
    identity_type: "anonymous",
    sender_name: "",
    sender_class: "",
    contact: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories");
        setCategories(response.data.data);
      } catch (error) {
        console.error(error);
        setErrorMessage("Gagal mengambil kategori.");
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: name === "category_id" ? Number(value) : value,
    }));
  };

  const handleIdentityChange = (value: IdentityType) => {
    setForm((previous) => ({
      ...previous,
      identity_type: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");
    try {
      const payload: AspirationPayload = {
        category_id: form.category_id,
        title: form.title,
        description: form.description,
        identity_type: form.identity_type,
      };
      if (form.identity_type === "identified") {
        payload.sender_name = form.sender_name;
        payload.sender_class = form.sender_class;
        payload.contact = form.contact;
      }
      const response = await submitAspiration(payload);
      console.log(response);
      setSuccessMessage("Aspirasi berhasil dikirim!");
      setForm({
        category_id: 0,
        title: "",
        description: "",
        identity_type: "anonymous",
        sender_name: "",
        sender_class: "",
        contact: "",
      });
    } catch (error) {
      console.error(error);
      setErrorMessage("Gagal mengirim aspirasi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>Kirim Aspirasi</h1>

      <form onSubmit={handleSubmit}>
        <label>Kategori</label>

        <select
          name="category_id"
          value={form.category_id}
          onChange={handleChange}
          required
        >
          <option value={0}>Pilih kategori</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <label>Judul Aspirasi</label>

        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Deskripsi Aspirasi</label>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <label>Identitas Pengirim</label>

        <select
          value={form.identity_type}
          onChange={(event) =>
            handleIdentityChange(event.target.value as IdentityType)
          }
        >
          <option value="anonymous">Anonim</option>
          <option value="identified">Dengan Identitas</option>
        </select>

        {form.identity_type === "identified" && (
          <>
            <label>Nama</label>

            <input
              type="text"
              name="sender_name"
              value={form.sender_name}
              onChange={handleChange}
              required
            />

            <label>Kelas</label>

            <input
              type="text"
              name="sender_className"
              value={form.sender_class}
              onChange={handleChange}
              required
            />

            <label>Kontak</label>

            <input
              type="text"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Mengirim..." : "Kirim Aspirasi"}
        </button>
      </form>

      {successMessage && <p>{successMessage}</p>}
      {errorMessage && <p>{errorMessage}</p>}
    </main>
  );
}

export default SubmitAspirationPage;
