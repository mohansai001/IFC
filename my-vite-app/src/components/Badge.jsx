/**
 * Badge Component
 * @param {Object} props - Component props
 * @param {React.ReactNode} [props.children] - Badge content
 * @param {string} [props.color="gray"] - Badge color
 * @param {string} [props.className] - Additional CSS classes
 */
export function Badge({ children, color = 'gray', className = '' }) {
  const colorStyles = {
    gray: 'bg-gray-200 text-gray-800',
    blue: 'bg-blue-200 text-blue-800',
    green: 'bg-green-200 text-green-800',
    red: 'bg-red-200 text-red-800',
    yellow: 'bg-yellow-200 text-yellow-800',
  };
  
  const finalClassName = `inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorStyles[color]} ${className}`.trim();
  
  return (
    <span className={finalClassName}>
      {children}
    </span>
  );
}
