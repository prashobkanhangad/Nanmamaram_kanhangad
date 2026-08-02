"use client";

import { useMemo, useState, useTransition } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import {
  deleteInitiativeAction,
  saveInitiativeAction,
} from "@/app/actions/admin";
import type { InitiativeRecord, PublishStatus } from "@/lib/types/content";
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
  highlight: "",
  description: "",
  stat: "",
  status: "draft" as PublishStatus,
  image: "",
};

export function InitiativesManager({ initialItems }: { initialItems: InitiativeRecord[] }) {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<InitiativeRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.highlight.toLowerCase().includes(q) ||
        i.status.includes(q),
    );
  }, [items, query]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setError(null);
    setOpen(true);
  };

  const openEdit = (item: InitiativeRecord) => {
    setEditing(item);
    setForm({
      title: item.title,
      highlight: item.highlight,
      description: item.description,
      stat: item.stat,
      status: item.status,
      image: item.image,
    });
    setError(null);
    setOpen(true);
  };

  const save = () => {
    startTransition(async () => {
      const result = await saveInitiativeAction({
        id: editing?.id,
        ...form,
      });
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

  const remove = (id: string) => {
    startTransition(async () => {
      const result = await deleteInitiativeAction(id);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setItems((prev) => prev.filter((i) => i.id !== id));
    });
  };

  return (
    <div>
      <AdminPageHeader
        title="Initiatives"
        description="Add and edit programmes stored in Supabase."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" /> Add initiative
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search initiatives…"
            className={`${inputClass} pl-9`}
          />
        </div>
        <p className="text-xs text-muted-foreground">{filtered.length} items</p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No initiatives" description="Add a programme or adjust your search." />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="surface-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt=""
                  className="h-24 w-full rounded-2xl object-cover sm:h-20 sm:w-28"
                />
              ) : (
                <div className="h-24 w-full rounded-2xl bg-secondary sm:h-20 sm:w-28" />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-semibold">{item.title}</h2>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{item.highlight}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {item.stat} · Updated {item.updatedAt}
                </p>
              </div>
              <div className="flex gap-2">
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
                  onClick={() => remove(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdminModal
        open={open}
        title={editing ? "Edit initiative" : "Add initiative"}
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
          <Field label="Highlight">
            <input
              className={inputClass}
              value={form.highlight}
              onChange={(e) => setForm((f) => ({ ...f, highlight: e.target.value }))}
            />
          </Field>
          <Field label="Description">
            <textarea
              className={textareaClass}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Stat / label">
              <input
                className={inputClass}
                value={form.stat}
                onChange={(e) => setForm((f) => ({ ...f, stat: e.target.value }))}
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
        </div>
      </AdminModal>
    </div>
  );
}
