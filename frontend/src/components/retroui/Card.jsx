import { cn } from "@/lib/utils";
import { Text } from "@/components/retroui/Text";

const Card = ({
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "inline-block border-4 border-black rounded-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] bg-card",
        className
      )}
      {...props} 
    />
  );
};

const CardHeader = ({
  className,
  ...props
}) => {
  return (
    <div 
      className={cn("flex flex-col justify-start p-6", className)} 
      {...props} 
    />
  );
};

const CardTitle = ({
  className,
  ...props
}) => {
  return (
    <Text 
      as="h3" 
      className={cn("text-2xl font-black leading-none tracking-tight mb-2", className)} 
      {...props} 
    />
  );
};

const CardDescription = ({
  className,
  ...props
}) => (
  <p 
    className={cn("text-sm text-gray-600 font-medium", className)} 
    {...props} 
  />
);

const CardContent = ({
  className,
  ...props
}) => {
  return (
    <div 
      className={cn("p-6 pt-0", className)} 
      {...props} 
    />
  );
};

const CardFooter = ({
  className,
  ...props
}) => {
  return (
    <div 
      className={cn("flex items-center p-6 pt-0", className)} 
      {...props} 
    />
  );
};

// Export both ways for compatibility
const CardComponent = Object.assign(Card, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});

// Named exports for direct imports
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };

// Default export for component-style usage
export default CardComponent;