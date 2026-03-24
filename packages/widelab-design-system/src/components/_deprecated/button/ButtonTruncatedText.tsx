import { ReactNode } from 'react';

type ButtonTruncatedTextProps = {
  children: ReactNode;
};

const ButtonTruncatedText = ({ children }: ButtonTruncatedTextProps) => (
  <span className="truncate">{children}</span>
);

export { ButtonTruncatedText };
