import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Text } from "@/components/retroui/Text";

const alertVariants = cva(
  "relative w-full rounded-lg border-4 p-4 font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
  {
    variants: {
      variant: {
        default: "bg-white text-foreground border-black [&_svg]:shrink-0",
        solid: "bg-black text-white border-black",
        destructive: "bg-red-500 text-white border-red-700",
      },
      status: {
        error: "bg-red-300 text-red-900 border-red-900",
        success: "bg-green-300 text-green-900 border-green-900",
        warning: "bg-yellow-300 text-yellow-900 border-yellow-900",
        info: "bg-blue-300 text-blue-900 border-blue-900",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Alert = ({
  className,
  variant,
  status,
  ...props
}) => (
  <div
    role="alert"
    className={cn(alertVariants({ variant, status }), className)}
    {...props} 
  />
);
Alert.displayName = "Alert";

const AlertTitle = ({
  className,
  ...props
}) => (
  <Text 
    as="h5" 
    className={cn("font-black mb-1", className)} 
    {...props} 
  />
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = ({
  className,
  ...props
}) => (
  <div 
    className={cn("text-sm font-medium [&_p]:leading-relaxed", className)} 
    {...props} 
  />
);
AlertDescription.displayName = "AlertDescription";

// Export both ways for compatibility
const AlertComponent = Object.assign(Alert, {
  Title: AlertTitle,
  Description: AlertDescription,
});

// Named exports for direct imports
export { Alert, AlertTitle, AlertDescription };

// Default export for component-style usage
export default AlertComponent;