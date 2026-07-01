import { cn } from '../../utils/cn';

export default function Button({
  children,
  variant = 'primary',
  className,
  loading,
  disabled,
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'btn-primary',
    ghost: 'btn-ghost',
    outline: 'btn-outline',
  };

  return (
    <button
      type={type}
      className={cn(variants[variant] ?? variants.primary, className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="spinner" />
          <span>...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
