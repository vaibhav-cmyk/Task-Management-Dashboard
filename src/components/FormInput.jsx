export default function FormInput({
  label,
  id,
  as = "input",
  ...rest
}) {
  const Field = as;
  return (
    <label className="form-field" htmlFor={id}>
      <span className="form-label">{label}</span>
      <Field id={id} className="form-control" {...rest} />
    </label>
  );
}
