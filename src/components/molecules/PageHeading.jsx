import Text from '../atoms/Text.jsx';

export default function PageHeading({ title, subtitle }) {
  return (
    <div className="page-heading">
      <Text as="h1" variant="display-small">{title}</Text>
      <Text className="page-heading__subtitle">{subtitle}</Text>
    </div>
  );
}
