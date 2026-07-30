"use client";

import type { ReactNode } from "react";
import type { Content, FieldConfig } from "@/types/assets";

export function ContentForm({
  fields,
  value,
  onChange,
}: {
  fields: FieldConfig[];
  value: Content;
  onChange: (next: Content) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      {fields.map((field) => (
        <FieldRenderer
          key={field.key}
          field={field}
          value={value[field.key]}
          onChange={(v) => onChange({ ...value, [field.key]: v })}
        />
      ))}
    </div>
  );
}

function FieldRenderer({
  field,
  value,
  onChange,
}: {
  field: FieldConfig;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (v: any) => void;
}) {
  if (field.type === "text") {
    return (
      <Labeled label={field.label}>
        <input
          className="input"
          value={value ?? ""}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      </Labeled>
    );
  }

  if (field.type === "textarea") {
    return (
      <Labeled label={field.label}>
        <textarea
          className="input"
          rows={field.rows ?? 4}
          maxLength={field.maxLength}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      </Labeled>
    );
  }

  if (field.type === "image") {
    return (
      <Labeled label={field.label} hint={field.helpText}>
        <ImageField value={value} onChange={onChange} />
      </Labeled>
    );
  }

  return <ListFieldRenderer field={field} value={value ?? []} onChange={onChange} />;
}

function Labeled({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-black/80">{label}</span>
      {children}
      {hint && <span className="text-xs text-black/40">{hint}</span>}
    </label>
  );
}

function ImageField({
  value,
  onChange,
}: {
  value?: string;
  onChange: (v: string | undefined) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-14 w-14 rounded-md object-cover border border-black/10" />
      )}
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="text-sm"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => onChange(reader.result as string);
          reader.readAsDataURL(file);
        }}
      />
      {value && (
        <button type="button" onClick={() => onChange(undefined)} className="btn-ghost text-red-600">
          Quitar
        </button>
      )}
    </div>
  );
}

function ListFieldRenderer({
  field,
  value,
  onChange,
}: {
  field: Extract<FieldConfig, { type: "list" }>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: Record<string, any>[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (v: Record<string, any>[]) => void;
}) {
  const items = value ?? [];

  function updateItem(index: number, key: string, v: unknown) {
    onChange(items.map((it, i) => (i === index ? { ...it, [key]: v } : it)));
  }

  function addItem() {
    if (items.length >= field.max) return;
    const blank = Object.fromEntries(field.itemFields.map((f) => [f.key, ""]));
    onChange([...items, blank]);
  }

  function removeItem(index: number) {
    if (items.length <= field.min) return;
    onChange(items.filter((_, i) => i !== index));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-black/80">{field.label}</span>
        <button type="button" onClick={addItem} disabled={items.length >= field.max} className="btn-ghost">
          + {field.itemLabel}
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item, idx) => (
          <div key={idx} className="rounded-lg border border-black/10 p-3 flex flex-col gap-2 bg-black/[0.02]">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wide text-black/40">
                {field.itemLabel} {idx + 1}
              </span>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                disabled={items.length <= field.min}
                className="btn-ghost text-red-600"
              >
                Quitar
              </button>
            </div>
            {field.itemFields.map((sub) => (
              <FieldRenderer
                key={sub.key}
                field={sub}
                value={item[sub.key]}
                onChange={(v) => updateItem(idx, sub.key, v)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
