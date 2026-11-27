export default function Text({ as: Tag = 'p', variant = 'body-large', className = '', children }) {
  return <Tag className={`text-${variant} ${className}`}>{children}</Tag>;
}
