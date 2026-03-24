import { TextInputInfo, TextInputInfoProps } from './TextInputInfo';

export type TextInputSuffixProps = Omit<TextInputInfoProps, 'position'>;

export const TextInputSuffix = (props: TextInputSuffixProps) => {
  return <TextInputInfo position="suffix" {...props} />;
};

TextInputSuffix.displayName = 'TextInput.Suffix';
