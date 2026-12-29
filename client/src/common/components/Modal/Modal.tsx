import { useId, useLayoutEffect, useRef, type ReactNode, type SyntheticEvent } from 'react';
import { FaTimes } from 'react-icons/fa';
import { CloseButton, Dialog, ModalBody, ModalHeader } from './Modal.styled';

type Props = { title: string; onClose: () => void; children: ReactNode };

function Modal({ title, onClose, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The browser keeps the focus inside an open modal dialog and gives it back when it closes.
  // A layout effect, because it has to close before it leaves the page to do that.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  // Escape: the parent decides if the dialog is open, not the browser.
  function handleCancel(event: SyntheticEvent) {
    event.preventDefault();
    onClose();
  }

  return (
    <Dialog ref={dialogRef} aria-labelledby={titleId} onCancel={handleCancel}>
      <ModalHeader>
        <h2 id={titleId}>{title}</h2>
        <CloseButton type="button" aria-label="Close" onClick={onClose}>
          <FaTimes aria-hidden="true" />
        </CloseButton>
      </ModalHeader>
      <ModalBody>{children}</ModalBody>
    </Dialog>
  );
}

export default Modal;
