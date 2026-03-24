import { HTMLAttributes } from 'react';

import { cn } from '../../lib/utils';

export const SymbolsMap = {
  Command: '\u2318',
  Control: '\u2303',
  Option: '\u2325',
  Shift: '\u21E7',
  Enter: '\u23CE',
  Backspace: '\u232B',
  Tab: '\u21E5',
  Esc: '\u241B',
  Space: '\u2423',
  Up: '\u2191',
  Down: '\u2193',
  Left: '\u2190',
  Right: '\u2192',
  Home: '\u2196',
  End: '\u2198',
  PageUp: '\u21DE',
  PageDown: '\u21DF',
  Delete: '\u2421',
  CapsLock: '\u21EA',
};

type Symbols = keyof typeof SymbolsMap;

export type ShortcutProps = HTMLAttributes<HTMLDivElement> & {
  symbols: (Symbols | string)[];
  className?: string;
  emphasis?: 'high' | 'low';
};

const isSymbolKey = (key: string | Symbols): key is Symbols => {
  return key in SymbolsMap;
};

const Shortcut = ({ symbols, className, emphasis = 'high', ...props }: ShortcutProps) => {
  return (
    <div
      className={cn(
        'rounded-control-small text-static-text-subtle inline-flex h-7 min-w-7 items-center justify-center gap-1 border px-2',
        emphasis === 'high' ? 'border-static-border-base' : 'border-transparent',
        className,
      )}
      role="group"
      aria-label="Keyboard shortcut"
      {...props}
    >
      {symbols.map((symbol, index) => {
        return (
          <kbd key={index} aria-label={`${symbol} key`} className="typography-body-md">
            {isSymbolKey(symbol) ? SymbolsMap[symbol] : symbol}
          </kbd>
        );
      })}
    </div>
  );
};

export { Shortcut };
