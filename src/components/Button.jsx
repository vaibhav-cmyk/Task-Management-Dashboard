export default function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
