"use client";
export function ConfirmSubmit({ operation, children }: {operation: string; children: React.ReactNode}) {
  return <button className="admin-button" name="operation" value={operation} formNoValidate={["delete","unpublish"].includes(operation)}
    onClick={(event) => { if (!window.confirm(`Confirm: ${operation}?`)) event.preventDefault(); }}>{children}</button>;
}
