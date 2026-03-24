import * as ModalPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';

import { StatusModalContext } from './StatusModal.context';
import { StatusModalOrientation, StatusModalStatus } from './StatusModal.types';
import { StatusModalContainer } from './StatusModalContainer';
import { StatusModalContent } from './StatusModalContent';
import { StatusModalFooter } from './StatusModalFooter';
import { StatusModalOverlay } from './StatusModalOverlay';
import { StatusModalTitle } from './StatusModalTitle';

type StatusModalRootProps = React.ComponentPropsWithoutRef<typeof ModalPrimitive.Root> & {
  status?: StatusModalStatus;
  orientation?: StatusModalOrientation;
};

const StatusModalRoot = ({
  status = 'neutral',
  orientation = 'horizontal',
  children,
  ...props
}: StatusModalRootProps) => (
  <StatusModalContext.Provider value={{ status, orientation }}>
    <ModalPrimitive.Root {...props}>{children}</ModalPrimitive.Root>
  </StatusModalContext.Provider>
);

const StatusModal = {
  Root: StatusModalRoot,
  Close: ModalPrimitive.Close,
  Container: StatusModalContainer,
  Content: StatusModalContent,
  Footer: StatusModalFooter,
  Overlay: StatusModalOverlay,
  Title: StatusModalTitle,
  Trigger: ModalPrimitive.Trigger,
};

export { StatusModal };
