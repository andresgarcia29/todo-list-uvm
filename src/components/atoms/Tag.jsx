export default function Tag({ tone = 'default', children }) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}
