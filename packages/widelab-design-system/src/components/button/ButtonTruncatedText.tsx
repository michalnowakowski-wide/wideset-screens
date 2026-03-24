import { PropsWithChildren } from 'react';

const ButtonTruncatedText = ({ children }: PropsWithChildren) => (
  <span className="min-w-0 truncate">{children}</span>
);

ButtonTruncatedText.displayName = 'Button.TruncatedText';

export { ButtonTruncatedText };
