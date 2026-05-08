function Input({
  label,
  name,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-white font-medium">
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="bg-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-cyan-400"
      />
    </div>
  );
}

export default Input;