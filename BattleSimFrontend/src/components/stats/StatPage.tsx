import { useContext, useState } from "react";
import { BattleContext } from "../Context";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Prop setup for Statsline function
interface StatsProps {
  value: number
  label: string
  setValue: React.Dispatch<React.SetStateAction<number>>;
  limit?: boolean
}

const Statsline = ({ value, label, setValue, limit = true}: StatsProps) => {
  const clamp = limit?(v: number) => Math.min(100, Math.max(50, v)):(v: number) => Math.min(1000, Math.max(500, v));
  return (
    <div className="mt-5 text-3xl grid grid-cols-[auto_auto_auto_auto] gap-4 justify-center">
      <input
        type="number"
        value={value}
        onChange={e => setValue(Number(e.target.value))}
        onBlur={() => setValue(curr => clamp(curr))}
        className="w-26 text-right bg-transparent"
      />
      <button className="w-8 bg-transparent active:bg-stone-300" onClick={() => setValue(curr => clamp(curr - 1))}>-</button>
      <span className="w-64 text-center">{label}</span>
      <button className="w-8 bg-transparent active:bg-stone-300" onClick={() => setValue(curr => clamp(curr + 1))}>+</button>
    </div>
  )
}


export const Layout = ()=> {
  const navigate = useNavigate()

  const [loading, setLoading] = useState<boolean>(false)

  // Collect all context from Context.tsx
  const {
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
  } = useContext(BattleContext);

  const add_tactics = async () => {
    setLoading(true)
    const data = [{
      "type": tactics, "description": description
    }]

    const response = await axios.post(`http://127.0.0.1:8000/vector/ingest-tactics`, data)
    console.log(response)
    setLoading(false)
  }

  return (
    // Full Screen
    <div className="w-screen min-h-screen bg-gray-800"> 
    {/* Select Middle of Screen for Stats and everything */}
    <div className="w-[55%] mx-auto min-h-screen bg-stone-200 flex flex-col items-center gap-9">
    <h1 className="mt-10 text-gray-900 text-6xl border-[black]">Stats</h1>
    {/* Stat gap styling */}
    <div className="mt-10 space-y-27">
      {/* Stats Setup */}
        <Statsline value={cavalry} label="Empire cavarly" setValue={setCavalry} />
        <Statsline value={naval} label="Empire naval" setValue={setNaval} />
        <Statsline value={military} label="Empire Military" setValue={setMilitary} limit={false}/>
    </div>

    {/* Text Box Setup */}
      <div className="w-full max-w-xl flex flex-col gap-6 mt-8">
        <div className="flex items-center gap-4">
          <label className="w-48 text-lg text-gray-800">Tactic Type</label>
          <input
            defaultValue={tactics}
            type="text"
            onChange={e => setTactics(e.target.value)}
            className="flex-1 px-3 py-2 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 bg-amber-50"
          />
        </div>

          <div className="flex items-center gap-4">
            <label className="w-48 text-lg text-gray-800">Tactics Description</label>
            <input
              defaultValue={description}
              placeholder= "Description"
              type="text"
              onChange={e => setDescription(e.target.value)}
              className="flex-1 px-3 py-2 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 bg-amber-50"
            />
          </div>
        </div>
        {/* Button Styling */}
        <div className = "flex w-full justify-evenly">
          <button 
            onClick={() => navigate('/battle/quick')}
            disabled={loading}
            className="mt-10 px-10 py-3 text-xl font-semibold rounded-lg bg-red-900 text-stone-100 hover:bg-green-700 active:scale-95 transition disabled:bg-gray-700"
          >
            Quick Battle
          </button>
          <button
            onClick={add_tactics}
            disabled={loading}
            className="mt-10 px-10 py-3 text-xl font-semibold rounded-lg bg-blue-900 text-stone-100 hover:bg-green-700 active:scale-95 transition disabled:bg-gray-700"
          >
            Add Tactics
          </button>
          </div>
      </div>
    </div>
  );
}
