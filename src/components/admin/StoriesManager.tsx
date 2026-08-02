"use client";

import { useMemo, useState, useTransition } from "react";
import { Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import { deleteStoryAction, saveStoryAction } from "@/app/actions/admin";
import type { PublishStatus, StoryRecord } from "@/lib/types/content";
import { ImageField } from "@/components/admin/ImageField";
import {
  AdminModal,
  AdminPageHeader,
  EmptyState,
  Field,
  StatusBadge,
  inputClass,
  textareaClass,
} from "@/components/admin/AdminUI";

const emptyForm = {
  title: "",
  excerpt: "",
  program: "",
  place: "",
  date: "",
  status: "draft" as PublishStatus,
  featured: false,
  image: "",
};

export function StoriesManager({ initialItems }: { initialItems: StoryRecord[] }) {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<StoryRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.program.toLowerCase().includes(q) ||
        i.place.toLowerCase().includes(q),
    );
  }, [items, query]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setError(null);
    setOpen(true);
  };

  const openEdit = (item: StoryRecord) => {
    setEditing(item);
    setForm({
      title: item.title,
      excerpt: item.excerpt,
      program: item.program,
      place: item.place,
      date: item.date,
      status: item.status,
      featured: item.featured,
      image: item.image,
    });
    setError(null);
    setOpen(true);
  };

  const save = () => {
    startTransition(async () => {
      const result = await saveStoryAction({ id: editing?.id, ...form });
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

  return (
    <div>
      <AdminPageHeader
        title="Stories"
        description="Manage impact stories stored in Supabase."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" /> Add story
          </button>
        }
      />

      <div className="mb-5 relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search stories…"
          className={`${inputClass} pl-9`}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No stories" description="Add an impact highlight to get started." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden bg-secondary">
                {item.image && <img src={item.image} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={item.status} />
                  {item.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-warm/25 px-2.5 py-0.5 text-xs font-semibold text-warm-foreground">
                      <Star className="h-3 w-3" /> Featured
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{item.excerpt}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {item.program} · {item.place} · {item.date}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-sm font-medium hover:bg-secondary"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        const result = await deleteStoryAction(item.id);
                        if (!result.ok) {
                          alert(result.error);
                          return;
                        }
                        setItems((prev) => prev.filter((s) => s.id !== item.id));
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdminModal
        open={open}
        title={editing ? "Edit story" : "Add story"}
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
          <Field label="Title">
            <input
              className={inputClass}
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
          </Field>
          <Field label="Excerpt">
            <textarea
              className={textareaClass}
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Programme">
              <input
                className={inputClass}
                value={form.program}
                onChange={(e) => setForm((f) => ({ ...f, program: e.target.value }))}
              />
            </Field>
            <Field label="Place">
              <input
                className={inputClass}
                value={form.place}
                onChange={(e) => setForm((f) => ({ ...f, place: e.target.value }))}
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Date">
              <input
                type="date"
                className={inputClass}
                value={/^\d{4}-\d{2}-\d{2}$/.test(form.date) ? form.date : ""}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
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
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              className="h-4 w-4 rounded border-border"
            />
            Featured story
          </label>
        </div>
      </AdminModal>
    </div>
  );
}
