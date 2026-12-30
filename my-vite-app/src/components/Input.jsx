/**
 * Input Component
 * @param {Object} props - Component props
 * @param {string} [props.type="text"] - Input type
 * @param {string} [props.placeholder] - Placeholder text
 * @param {string} [props.value] - Input value
 * @param {Function} [props.onChange] - Change handler
 * @param {string} [props.className] - Additional CSS classes
 * @param {boolean} [props.disabled=false] - Disabled state
 */
export function Input({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange,
  className = '',
  disabled = false 
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`.trim()}
    />
  );
}
