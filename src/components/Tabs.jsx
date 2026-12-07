
import {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
} from "react";

const TabsContext = createContext(null);

function useTabs() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs components must be used inside Tabs");
  }

  return context;
}

function Tabs({ children, value, defaultValue, onValueChange }) {
  const [internalValue, setInternalValue] = useState(defaultValue);

  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const handleValueChange = useCallback((newValue) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }

    onValueChange?.(newValue);
  }, [isControlled, onValueChange]);

  const contextValue = useMemo(() => ({
    selectedValue,
    onValueChange: handleValueChange,
  }), [selectedValue, handleValueChange]);

  return (
    <TabsContext.Provider value={contextValue}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

function List({ children }) {
  return <div role="tablist">{children}</div>;
}

function Tab({ value, children }) {
  const { selectedValue, onValueChange } = useTabs();

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selectedValue === value}
      onClick={() => onValueChange(value)}
    >
      {children}
    </button>
  );
}

function Panel({ value, children }) {
  const { selectedValue } = useTabs();

  if (selectedValue !== value) {
    return null;
  }

  return <div role="tabpanel">{children}</div>;
}

Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Panel = Panel;

export default Tabs;
