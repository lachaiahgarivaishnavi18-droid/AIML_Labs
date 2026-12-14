import { FieldError, FieldLabel, fieldAttributes, type FormFieldProps } from "./form-field";

export function FormSelect(props: FormFieldProps & { initialValue?: string }) {
  const attributes = fieldAttributes(props);
  return (
    <div className={props.field.wide ? "enquiry-wide" : undefined}>
      <FieldLabel {...props} />
      <select {...attributes} defaultValue={props.initialValue ?? ""}>
        <option value="">{props.field.required ? "Select an option" : "Not specified"}</option>
        {props.field.options?.map((option) => <option key={option}>{option}</option>)}
      </select>
      <FieldError id={attributes.id} error={props.error} />
    </div>
  );
}
