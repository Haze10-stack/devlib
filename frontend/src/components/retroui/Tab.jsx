import { cn } from "@/lib/utils";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";

const Tabs = TabGroup;
const TabsPanels = TabPanels;

const TabsTriggerList = ({
  children,
  className,
  ...props
}) => {
  return (
    <TabList className={cn("flex flex-row space-x-2", className)} {...props}>
      {children}
    </TabList>
  );
};

const TabsTrigger = ({
  children,
  className,
  ...props
}) => {
  return (
    <Tab
      className={cn(
        "px-4 py-1 border-2 border-transparent data-selected:border-border data-selected:bg-primary data-selected:text-primary-foreground data-selected:font-semibold focus:outline-hidden",
        className
      )}
      {...props}>
      {children}
    </Tab>
  );
};

const TabsContent = ({
  children,
  className,
  ...props
}) => {
  return (
    <TabPanel className={cn("border-2 border-border mt-2 p-4", className)} {...props}>
      {children}
    </TabPanel>
  );
};

export { Tabs, TabsPanels, TabsTrigger, TabsContent, TabsTriggerList };
