import { createContext, useState } from "react";



interface BattleProps {
    cavalry: number;
    setCavalry: React.Dispatch<React.SetStateAction<number>>;
    naval: number;
    setNaval: React.Dispatch<React.SetStateAction<number>>;
    military: number;
    setMilitary: React.Dispatch<React.SetStateAction<number>>;
    tactics: string
    setTactics: React.Dispatch<React.SetStateAction<string>>;
    description: string;
    setDescription: React.Dispatch<React.SetStateAction<string>>;

}


export const BattleContext = createContext<BattleProps>({} as BattleProps);

export function BattleProvider({ children }: { children: React.ReactNode }) {
  const [cavalry, setCavalry] = useState(50);
  const [naval, setNaval] = useState(50);
  const [military, setMilitary] = useState(750);
  const [tactics, setTactics] = useState("");
  const [description, setDescription] = useState("")

  return (
    <BattleContext.Provider
      value={{
        cavalry,
        setCavalry,
        naval,
        setNaval,
        military,
        setMilitary,
        tactics,
        setTactics,
        description,
        setDescription
      }}
    >
      {children}
    </BattleContext.Provider>
  );
}