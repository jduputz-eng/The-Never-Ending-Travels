
import * as React from "react";

export function Card({ className = "", children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border border-gray-200 bg-white ${className}`}>{children}</div>;
}
export function CardHeader({ className = "", children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`px-4 py-3 ${className}`}>{children}</div>;
}
export function CardTitle({ className = "", children }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={`font-semibold ${className}`}>{children}</h3>;
}
export function CardContent({ className = "", children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`px-4 pb-4 ${className}`}>{children}</div>;
}
