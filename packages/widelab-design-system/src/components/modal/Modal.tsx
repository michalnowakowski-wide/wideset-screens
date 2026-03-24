import * as ModalPrimitive from '@radix-ui/react-dialog';

import { ModalContainer } from './ModalContainer';
import { ModalContent } from './ModalContent';
import { ModalDescription } from './ModalDescription';
import { ModalFooter } from './ModalFooter';
import { ModalHeader } from './ModalHeader';
import { ModalOverlay } from './ModalOverlay';
import { ModalTitle } from './ModalTitle';

const Modal = {
  Root: ModalPrimitive.Root,
  Close: ModalPrimitive.Close,
  Container: ModalContainer,
  Content: ModalContent,
  Description: ModalDescription,
  Footer: ModalFooter,
  Header: ModalHeader,
  Overlay: ModalOverlay,
  Title: ModalTitle,
  Trigger: ModalPrimitive.Trigger,
};

export { Modal };
