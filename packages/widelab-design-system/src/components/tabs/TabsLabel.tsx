import { TabsLabelProps } from './Tabs.types';

const TabsLabel = ({ children, ...props }: TabsLabelProps) => <span {...props}>{children}</span>;

TabsLabel.displayName = 'Tabs.Label';

export { TabsLabel };
