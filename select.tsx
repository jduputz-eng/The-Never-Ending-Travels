
"use client";
import * as React from "react";

type Ctx = {
  value: string;
  setValue: (v: string) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
  items: { value: string; label: string }[];
  setItems: React.Dispatch<React.SetStateAction<{ value: string; label: string }[]>>;
};
const SelectCtx = React.createContext<Ctx | null>(null);

export function Select({ value, onValueChange, children }: { value: string; onValueChange: (v: string) => void; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [items, setItems] = React.useState<{ value: string; label: string }[]>([]);
  const ctx: Ctx = { value, setValue: onValueChange, open, setOpen, items, setItems };
  return <SelectCtx.Provider value={ctx}>{children}</SelectCtx.Provider>;
}

export function SelectTrigger({ className = "", children }: React.HTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext<SelectCtx | null>(SelectCtx)!;
  return (
    <button
      type="button"
      className={`w-full rounded-xl border border-gray-300 px-3 py-2 text-sm flex items-center justify-between ${className}`}
      onClick={() => ctx.setOpen(!ctx.open)}
    >
      {children}
    </button>
  );
}

export function SelectValue() {
  const ctx = React.useContext<SelectCtx | null>(SelectCtx)!;
  const current = ctx.items.find((i) => i.value === ctx.value);
  return <span>{current ? current.label : ctx.value}</span>;
}

export function SelectContent({ children }: { children: React.ReactNode }) {
  const ctx = React.useContext<SelectCtx | null>(SelectCtx)!;
  if (!ctx.open) return null;
  return (
    <div className="absolute mt-1 w-40 rounded-xl border bg-white shadow z-50">
      {children}
    </div>
  );
}

export function SelectItem({ value, children }: { value: string; children: React.ReactNode }) {
  const ctx = React.useContext<SelectCtx | null>(SelectCtx)!;
  React.useEffect(() => {
    const label = typeof children === "string" ? children : String(children);
    ctx.setItems((prev) => (prev.some((i) => i.value === value) ? prev : [...prev, { value, label }]));
  }, []);
  return (
    <div
      className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
      onClick={() => {
        ctx.setValue(value);
        ctx.setOpen(false);
      }}
    >
      {children}
    </div>
  );
}
