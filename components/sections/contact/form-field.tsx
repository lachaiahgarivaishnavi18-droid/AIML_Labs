import type { EnquiryField } from "@/data/enquiry-forms";

export interface FormFieldProps {
  field: EnquiryField;
  prefix: string;
  error?: string;
}

export function FieldLabel({ field, prefix }: FormFieldProps) {
  return (
    <label htmlFor={`${prefix}-${field.name}`} className="enquiry-label">
      {field.label} {field.required ? <span aria-hidden="true">*</span> : <span className="enquiry-optional">(optional)</span>}
    </label>
  );
}

export function FieldError({ error, id }: { error?: string; id: string }) {
  return error ? <p id={`${id}-error`} className="enquiry-field-error">{error}</p> : null;
}

export function fieldAttributes({ field, prefix, error }: FormFieldProps) {
  const id = `${prefix}-${field.name}`;
  return { id, name: field.name, required: field.required, "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined };
}

export function FormField(props: FormFieldProps) {
  const { field, error } = props;
  const attributes = fieldAttributes(props);
  return (
    <div className={field.wide ? "enquiry-wide" : undefined}>
      <FieldLabel {...props} />
      {field.type === "textarea" ? (
        <textarea {...attributes} maxLength={field.maxLength} rows={5} />
      ) : (
        <input {...attributes} type={field.type ?? "text"} maxLength={field.maxLength} autoComplete={field.autoComplete} />
      )}
      <FieldError id={attributes.id} error={error} />
    </div>
  );
}
