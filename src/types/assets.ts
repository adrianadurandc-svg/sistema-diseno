import type { ComponentType } from "react";

export type FieldConfig =
  | {
      type: "text";
      key: string;
      label: string;
      placeholder?: string;
      maxLength?: number;
    }
  | {
      type: "textarea";
      key: string;
      label: string;
      rows?: number;
      maxLength?: number;
    }
  | {
      type: "image";
      key: string;
      label: string;
      helpText?: string;
    }
  | {
      type: "list";
      key: string;
      label: string;
      itemLabel: string;
      itemFields: FieldConfig[];
      min: number;
      max: number;
    };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Content = Record<string, any>;

export type ExportFormat = "png" | "pdf-slide" | "pdf-document" | "html";

export interface AssetTypeDefinition {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  format: ExportFormat;
  /** Pixel size for png / pdf-slide formats (also used to size the on-screen preview). */
  dimensions?: { width: number; height: number };
  fields: FieldConfig[];
  defaultContent: Content;
  Template: ComponentType<{ content: Content; scale?: number }>;
  /** Content key used to build a human-readable filename, e.g. "title" or "clientName". */
  titleField?: string;
}

export interface CategoryDefinition {
  slug: string;
  label: string;
  description: string;
  types: AssetTypeDefinition[];
}
