import { useState } from "react";
import api from "../../api/axios";

const emptyForm = {
  name: "",
  price: "",
  discount: "",
  category: "",
  stock: "",
  description: "",
  bgcolor: "#DDD3BC",
  panelcolor: "#EDE6D6",
  textcolor: "#211D1A",
};

export default function ProductFormModal({ product, onClose, onSaved }) {
  const isEdit = Boolean(product);
  const [form, setForm] = useState(
    isEdit
      ? {
          name: product.name || "",
          price: product.price || "",
          discount: product.discount || "",
          category: product.category || "",
          stock: product.stock || "",
          description: product.description || "",
          bgcolor: product.bgcolor || "#DDD3BC",
          panelcolor: product.panelcolor || "#EDE6D6",
          textcolor: product.textcolor || "#211D1A",
        }
      : emptyForm
  );
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (imageFile) data.append("image", imageFile);

      if (isEdit) {
        await api.put(`/owner/products/${product._id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/owner/products", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't save the product.");
    }
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 p-4">
      <div className="bg-cream rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="font-display text-2xl font-semibold mb-5">
          {isEdit ? "Edit product" : "Add a new bag"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            placeholder="Product name"
            value={form.name}
            onChange={update("name")}
            className="w-full border-2 border-ink/15 rounded-xl px-4 py-2.5 font-body text-sm focus:outline-none focus:border-saddle"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              required
              type="number"
              placeholder="Price (₹)"
              value={form.price}
              onChange={update("price")}
              className="border-2 border-ink/15 rounded-xl px-4 py-2.5 font-body text-sm focus:outline-none focus:border-saddle"
            />
            <input
              type="number"
              placeholder="Discount (%)"
              value={form.discount}
              onChange={update("discount")}
              className="border-2 border-ink/15 rounded-xl px-4 py-2.5 font-body text-sm focus:outline-none focus:border-saddle"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Category (e.g. Backpack)"
              value={form.category}
              onChange={update("category")}
              className="border-2 border-ink/15 rounded-xl px-4 py-2.5 font-body text-sm focus:outline-none focus:border-saddle"
            />
            <input
              type="number"
              placeholder="Stock quantity"
              value={form.stock}
              onChange={update("stock")}
              className="border-2 border-ink/15 rounded-xl px-4 py-2.5 font-body text-sm focus:outline-none focus:border-saddle"
            />
          </div>

          <textarea
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={update("description")}
            className="w-full border-2 border-ink/15 rounded-xl px-4 py-2.5 font-body text-sm focus:outline-none focus:border-saddle"
          />

          <div>
            <label className="font-body text-xs text-ink/60 block mb-1">Background swatch color</label>
            <input type="color" value={form.bgcolor} onChange={update("bgcolor")} className="h-10 w-16 rounded" />
          </div>

          <div>
            <label className="font-body text-xs text-ink/60 block mb-1">
              Product image {isEdit && "(leave empty to keep current)"}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="w-full font-body text-sm"
            />
          </div>

          {error && <p className="font-body text-sm text-rust">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-ink/15 py-2.5 rounded-full font-body text-sm hover:bg-ink/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-saddle text-cream py-2.5 rounded-full font-body text-sm font-medium hover:bg-saddleDark disabled:opacity-50"
            >
              {saving ? "Saving…" : isEdit ? "Save changes" : "Add product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
