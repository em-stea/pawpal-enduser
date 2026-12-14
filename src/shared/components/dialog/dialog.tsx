"use client";

import * as React from "react";
import {Dialog as DialogPrimitive} from "@base-ui/react/dialog";
import {XIcon} from "lucide-react";
import {useRouter} from "next/navigation";

import {Button} from "@/shared/components/button/button";
import {cn} from "@/shared/lib/tw-merge/utils";

import {
  dialogBodyVariants,
  dialogContentVariants,
  dialogDescriptionVariants,
  dialogFooterVariants,
  dialogHeaderVariants,
  dialogOverlayVariants,
  dialogTitleVariants,
  type DialogVariantProps,
} from "./dialog.styles";

type DialogVariant = Exclude<DialogVariantProps["variant"], null | undefined>;

interface DialogContextProps {
  variant: DialogVariant;
}

const DialogContext = React.createContext<DialogContextProps>({variant: "default"});

function useDialog() {
  return React.use(DialogContext);
}

function Dialog({
  open = true,
  onOpenChange,
  navigateOnClose = true,
  ...props
}: DialogPrimitive.Root.Props & {
  navigateOnClose?: boolean;
}) {
  const router = useRouter();

  return (
    <DialogPrimitive.Root
      data-slot="dialog"
      open={open}
      onOpenChange={(nextOpen, eventDetails) => {
        onOpenChange?.(nextOpen, eventDetails);

        if (!nextOpen && navigateOnClose) {
          router.back();
        }
      }}
      {...props}
    />
  );
}

function DialogTrigger({...props}: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({...props}: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({...props}: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({className, ...props}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      className={cn(dialogOverlayVariants(), className)}
      data-slot="dialog-overlay"
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  variant = "default",
  ...props
}: DialogPrimitive.Popup.Props &
  Omit<DialogVariantProps, "variant"> & {
    showCloseButton?: boolean;
    variant?: DialogVariant;
  }) {
  return (
    <DialogContext value={{variant}}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Popup
          className={cn(dialogContentVariants({variant}), className)}
          data-slot="dialog-content"
          data-variant={variant}
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              data-slot="dialog-close"
              render={
                <Button
                  aria-label="Cerrar"
                  className="absolute top-4 right-4 size-auto min-h-9 min-w-9 bg-tertiary-850 p-2 text-primary-300"
                  size="sm"
                  variant="icon"
                />
              }
            >
              <XIcon className="size-4.5" />
              <span className="sr-only">Cerrar</span>
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogPortal>
    </DialogContext>
  );
}

function DialogHeader({className, ...props}: React.ComponentProps<"div">) {
  const {variant} = useDialog();

  return (
    <div
      className={cn(dialogHeaderVariants({variant}), className)}
      data-slot="dialog-header"
      {...props}
    />
  );
}

function DialogBody({className, ...props}: React.ComponentProps<"div">) {
  const {variant} = useDialog();

  return (
    <div
      className={cn(dialogBodyVariants({variant}), className)}
      data-slot="dialog-body"
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) {
  return (
    <div className={cn(dialogFooterVariants(), className)} data-slot="dialog-footer" {...props}>
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="secondary" />}>
          Cerrar
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({className, ...props}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      className={cn(dialogTitleVariants(), className)}
      data-slot="dialog-title"
      {...props}
    />
  );
}

function DialogDescription({className, ...props}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      className={cn(dialogDescriptionVariants(), className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
