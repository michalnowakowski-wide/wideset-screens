import { Popup } from '../popup/Popup';
import { ComboBoxContext, useCreateComboBoxContextValue } from './ComboBox.context';
import { ComboBoxRootProps } from './ComboBox.types';

const ComboBoxRoot = ({ children, ...props }: ComboBoxRootProps) => {
  const contextValue = useCreateComboBoxContextValue(props);

  return (
    <ComboBoxContext.Provider value={contextValue}>
      <Popup.Root {...props} open={contextValue.open} onOpenChange={contextValue.onOpenChange}>
        {children}
      </Popup.Root>
    </ComboBoxContext.Provider>
  );
};

export { ComboBoxRoot };
