import { TextInputInfo, TextInputInfoProps } from './TextInputInfo';

export type TextInputPrefixProps = Omit<TextInputInfoProps, 'position'>;

export const TextInputPrefix = (props: TextInputPrefixProps) => {
  return <TextInputInfo position="prefix" {...props} />;
};

TextInputPrefix.displayName = 'TextInput.Prefix';
