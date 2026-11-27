export default function Icon({ name, tone = 'inherit' }) {
  return (
    <span className={`icon icon--${tone} material-symbols-rounded`} aria-hidden="true">
      {name}
    </span>
  );
}
