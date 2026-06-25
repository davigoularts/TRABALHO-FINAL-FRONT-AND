function InputField({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  erro,
  labelExtra,
}) {
  return (
    <div>
      <label htmlFor={name}>
        {label}
        {labelExtra}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {erro && <p className="formulario__erro">{erro}</p>}
    </div>
  );
}

export default InputField;
