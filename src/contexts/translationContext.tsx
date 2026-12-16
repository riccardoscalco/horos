import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

// Context type definition
type Translation = { x: number; y: number };
type ContextType = {
  translation: Translation;
  setTranslation: Dispatch<SetStateAction<Translation>>;
};

// Create Context with default values
const Context = createContext<ContextType>({
  translation: { x: 0, y: 0 },
  setTranslation: () => {},
});

export const useTranslation = () => {
  const context = useContext(Context);
  if (context === undefined) {
    throw new Error("useOnboardingContext must be inside TranslationProvider");
  }
  return context;
};

// Provider Component
export const TranslationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [translation, setTranslation] = useState<Translation>({ x: 0, y: 0 });

  return (
    <Context.Provider value={{ translation, setTranslation }}>
      {children}
    </Context.Provider>
  );
};
