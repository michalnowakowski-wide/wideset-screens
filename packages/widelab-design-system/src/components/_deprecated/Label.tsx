export type LabelProps = {
  label: string;
  description?: string;
  id?: string;
  className?: string;
};

const Label = ({ label, description, id, className }: LabelProps) => (
  <label htmlFor={id} className={className}>
    <div className="text-dynamic-text-secondary-default typography-label-sm">{label}</div>
    {description && (
      <div className="text-static-text-subtle typography-body-sm mt-1">{description}</div>
    )}
  </label>
);

export { Label };
