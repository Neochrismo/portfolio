import { CloseButton, Dialog, Portal } from "@chakra-ui/react";
import { useAlertContext } from "../context/alertContext";

/**
 * Global pop-up that shows the result of the contact form
 * (success or error). Opened from anywhere through the alert context.
 */
function Alert() {
  const { isOpen, type, message, onClose } = useAlertContext();
  const isSuccess = type === "success";

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(e) => {
        if (!e.open) onClose();
      }}
      role="alertdialog"
      placement="center"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content
            mx={4}
            py={4}
            backgroundColor={isSuccess ? "#81C784" : "#FF8A65"}
            color="gray.900"
          >
            <Dialog.Header>
              <Dialog.Title fontSize="lg" fontWeight="bold">
                {isSuccess ? "All good!" : "Oops!"}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>{message}</Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" color="gray.900" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}

export default Alert;
