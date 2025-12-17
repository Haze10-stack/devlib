"use client";

import * as ReactDialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import React from "react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { X } from "lucide-react";

const Dialog = ReactDialog.Root;
const DialogTrigger = ReactDialog.Trigger;

const overlayVariants = cva(
  `fixed bg-black/80 font-head
  data-[state=open]:fade-in-0
  data-[state=open]:animate-in 
  data-[state=closed]:animate-out 
  data-[state=closed]:fade-out-0`,
  {
    variants: {
      variant: {
        default: "inset-0 z-50 bg-black/85",
        none: "fixed bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const DialogBackdrop = React.forwardRef(function DialogBackdrop(
  inputProps,
  forwardedRef
) {
  const { variant = "default", className, ...props } = inputProps;

  return (
    <ReactDialog.Overlay
      className={cn(overlayVariants({ variant }), className)}
      ref={forwardedRef}
      {...props}
    />
  );
});
DialogBackdrop.displayName = "DialogBackdrop";

const dialogVariants = cva(
  `fixed left-[50%] top-[50%] z-50 grid rounded-lg overflow-hidden w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-200 
  data-[state=open]:animate-in 
  data-[state=open]:fade-in-0 
  data-[state=open]:zoom-in-95 
  data-[state=closed]:animate-out 
  data-[state=closed]:fade-out-0 
  data-[state=closed]:zoom-out-95`,
  {
    variants: {
      size: {
        auto: "max-w-fit",
        sm: "lg:max-w-[30%]",
        md: "lg:max-w-[40%]",
        lg: "lg:max-w-[50%]",
        xl: "lg:max-w-[60%]",
        "2xl": "lg:max-w-[70%]",
        "3xl": "lg:max-w-[80%]",
        "4xl": "lg:max-w-[90%]",
        screen: "max-w-[100%]",
      },
    },
    defaultVariants: {
      size: "auto",
    },
  }
);

const DialogContent = React.forwardRef(function DialogContent(
  inputProps,
  forwardedRef
) {
  const { children, size = "auto", className, overlay, ...props } = inputProps;

  return (
    <ReactDialog.Portal>
      <DialogBackdrop {...overlay} />
      <ReactDialog.Content
        className={cn(dialogVariants({ size }), className)}
        ref={forwardedRef}
        {...props}
      >
        <VisuallyHidden>
          <ReactDialog.Title />
        </VisuallyHidden>
        <div className="flex flex-col relative">{children}</div>
      </ReactDialog.Content>
    </ReactDialog.Portal>
  );
});
DialogContent.displayName = "DialogContent";

const DialogTitle = React.forwardRef(function DialogTitle(
  { children, className, ...props },
  ref
) {
  return (
    <ReactDialog.Title
      ref={ref}
      className={cn("text-2xl font-black", className)}
      {...props}
    >
      {children}
    </ReactDialog.Title>
  );
});
DialogTitle.displayName = "DialogTitle";

const DialogDescription = ({ children, className, ...props }) => {
  return (
    <ReactDialog.Description
      className={cn("text-sm text-gray-600 font-medium", className)}
      {...props}
    >
      {children}
    </ReactDialog.Description>
  );
};
DialogDescription.displayName = "DialogDescription";

const dialogFooterVariants = cva(
  "flex items-center justify-end border-t-4 border-black min-h-12 gap-4 px-6 py-4",
  {
    variants: {
      variant: {
        default: "bg-white",
      },
      position: {
        fixed: "sticky bottom-0",
        static: "static",
      },
    },
    defaultVariants: {
      position: "static",
    },
  }
);

const DialogFooter = ({ children, className, position, variant, ...props }) => {
  return (
    <div
      className={cn(dialogFooterVariants({ position, variant }), className)}
      {...props}
    >
      {children}
    </div>
  );
};
DialogFooter.displayName = "DialogFooter";

const dialogHeaderVariants = cva(
  "flex items-center justify-between border-b-4 border-black px-6 py-4 min-h-14",
  {
    variants: {
      variant: {
        default: "bg-yellow-300",
      },
      position: {
        fixed: "sticky top-0",
        static: "static",
      },
    },
    defaultVariants: {
      variant: "default",
      position: "static",
    },
  }
);

const DialogHeaderDefaultLayout = ({ children }) => {
  return (
    <>
      {children}
      <ReactDialog.Close
        title="Close"
        className="cursor-pointer hover:scale-110 transition-transform rounded-full p-1 hover:bg-black/10"
        asChild
      >
        <button type="button" className="border-none bg-transparent">
          <X className="h-6 w-6" />
        </button>
      </ReactDialog.Close>
    </>
  );
};

const DialogHeader = ({
  children,
  className,
  position,
  variant,
  asChild,
  ...props
}) => {
  return (
    <div
      className={cn(dialogHeaderVariants({ position, variant }), className)}
      {...props}
    >
      {asChild ? children : <DialogHeaderDefaultLayout>{children}</DialogHeaderDefaultLayout>}
    </div>
  );
};
DialogHeader.displayName = "DialogHeader";

// Export both ways for compatibility
const DialogComponent = Object.assign(Dialog, {
  Trigger: DialogTrigger,
  Header: DialogHeader,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Footer: DialogFooter,
});

// Named exports
export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
};

// Default export
export default DialogComponent;