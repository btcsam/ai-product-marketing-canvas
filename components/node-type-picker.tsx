"use client";

import { NODE_TYPE_LABELS } from "@/lib/workflow/default-product-marketing-workflow";
import { CHILD_NODE_TYPES } from "@/lib/workflow/default-product-marketing-workflow";
import type { NodeType } from "@/lib/workflow/types";

export function NodeTypePicker({
  value,
  onChange
}: {
  value: NodeType;
  onChange: (value: NodeType) => void;
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as NodeType)}
      className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    >
      {CHILD_NODE_TYPES.map((type) => (
        <option key={type} value={type}>
          {NODE_TYPE_LABELS[type]}
        </option>
      ))}
    </select>
  );
}
