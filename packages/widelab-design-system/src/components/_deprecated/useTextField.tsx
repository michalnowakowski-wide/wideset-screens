import { useId, useState } from 'react';

import { TextInputProps } from './TextInput';

type UseTextFieldProps<T extends HTMLInputElement | HTMLTextAreaElement> = {
  id?: TextInputProps['id'];
  value?: TextInputProps['value'];
  defaultValue?: TextInputProps['defaultValue'];
  onChange?: React.ChangeEventHandler<T>;
  charactersLimit?: number;
};

export const useTextField = <T extends HTMLInputElement | HTMLTextAreaElement>(
  props: UseTextFieldProps<T>,
) => {
  const initialCount =
    typeof props.value === 'string'
      ? props.value.length
      : typeof props.defaultValue === 'string'
        ? props.defaultValue.length
        : 0;

  const [charactersCount, setCharactersCount] = useState(initialCount);

  const onChange: React.ChangeEventHandler<T> = (event) => {
    if (props.charactersLimit) {
      setCharactersCount(event.target.value.length);
    }
    if (props.onChange) {
      props.onChange(event);
    }
  };

  const helperTextId = useId();
  const fallbackId = useId();
  const id = props.id || fallbackId;

  return {
    onChange,
    charactersCount,
    id,
    helperTextId,
  };
};
