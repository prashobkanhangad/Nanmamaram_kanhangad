"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { ImagePlus, Pencil, Trash2, Upload } from "lucide-react";
import {
  deleteGalleryAction,
  saveGalleryAction,
  uploadMediaAction,
} from "@/app/actions/admin";
import type { GalleryRecord, PublishStatus } from "@/lib/types/content";
import { ImageField } from "@/components/admin/ImageField";
import {
  AdminModal,
  AdminPageHeader,
  EmptyState,
  Field,
  StatusBadge,
  inputClass,
} from "@/components/admin/AdminUI";

const emptyForm = {
  alt: "",
  category: "Meals",
  status: "draft" as PublishStatus,
  image: "",
};

const categories = [
  "Meals",
  "Healthcare",
  "Volunteers",
  "Education",
  "Emergency",
  "Impact",
  "Environment",
];

export function GalleryManager({ initialItems }: { initialItems: GalleryRecord[] }) {
  const [items, setItems] = useState(initialItems);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setError(null);
    setOpen(true);
  };

  const openEdit = (item: GalleryRecord) => {
    setEditing(item);
    setForm({
      alt: item.alt,
      category: item.category,
      status: item.status,
      image: item.image,
    });
    setError(null);
    setOpen(true);
  };

  const save = () => {
    startTransition(async () => {
      const result = await saveGalleryAction({ id: editing?.id, ...form });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setItems((prev) => {
        const exists = prev.some((i) => i.id === result.data.id);
        return exists
          ? prev.map((i) => (i.id === result.data.id ? result.data : i))
          : [result.data, ...prev];
      });
      setOpen(false);
    });
  };

  const quickUpload = (file: File | null) => {
    if (!file) return;
    startTransition(async () => {
      const fd = new FormData();
      fd.set("file", file);
      const uploaded = await uploadMediaAction(fd);
      if (!uploaded.ok) {
        alert(uploaded.error);
        return;
      }
      const result = await saveGalleryAction({
        alt: file.name.replace(/\.[^.]+$/, ""),
        category: "Impact",
        status: "draft",
        image: uploaded.data.url,
      });
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setItems((prev) => [result.data, ...prev]);
    });
  };

  return (
    <div>
      <AdminPageHeader
        title="Gallery"
        description="Upload photos to Supabase Storage and publish them to the site."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <ImagePlus className="h-4 w-4" /> Add image
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            filter === "all" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              filter === c ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={pending}
        onClick={() => fileRef.current?.click()}
        className="mb-5 flex w-full flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-background/70 px-6 py-10 text-center transition hover:border-primary/40 hover:bg-secondary/50 disabled:opacity-60"
      >
        <Upload className="h-6 w-6 text-primary" />
        <p className="text-sm font-semibold">
          {pending ? "Uploading…" : "Drop images here or click to upload"}
        </p>
        <p className="text-xs text-muted-foreground">Saved to Supabase Storage bucket “media”</p>
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => quickUpload(e.target.files?.[0] ?? null)}
      />

      {filtered.length === 0 ? (
        <EmptyState title="No images" description="Upload gallery photos to display on the website." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                {item.image && (
                  <img src={item.image} alt={item.alt} className="h-full w-full object-cover" />
                )}
                <div className="absolute left-3 top-3">
                  <StatusBadge status={item.status} />
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold line-clamp-1">{item.alt}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.category} · {item.uploadedAt}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        const result = await deleteGalleryAction(item.id);
                        if (!result.ok) {
                          alert(result.error);
                          return;
                        }
                        setItems((prev) => prev.filter((g) => g.id !== item.id));
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdminModal
        open={open}
        title={editing ? "Edit image" : "Add image"}
        onClose={() => setOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={save}
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
            >
              {pending ? "Saving…" : "Save"}
            </button>
          </div>
        }
      >
        <div className="grid gap-4">
          {error && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
          <Field label="Alt text / caption">
            <input
              className={inputClass}
              value={form.alt}
              onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category">
              <select
                className={inputClass}
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Status">
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value as PublishStatus }))
                }
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
          </div>
          <ImageField value={form.image} onChange={(image) => setForm((f) => ({ ...f, image }))} />
        </div>
      </AdminModal>
    </div>
  );
}
