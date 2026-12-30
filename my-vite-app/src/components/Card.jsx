/**
 * Card Component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} [props.variant="default"] - Card variant
 * @param {string} [props.className] - Additional CSS classes
 */
export function Card({ children, variant = 'default', className = '' }) {
  const baseStyles = 'rounded-lg shadow transition-shadow';
  
  const variantStyles = {
    default: 'bg-white border border-gray-200 hover:shadow-lg',
    elevated: 'bg-white shadow-lg',
    outlined: 'bg-white border-2 border-blue-500',
  };
  
  const finalClassName = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();
  
  return (
    <div className={finalClassName}>
      {children}
    </div>
  );
}
