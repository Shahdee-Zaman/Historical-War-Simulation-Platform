import { useNavigate } from "react-router-dom"

export const Landing = () => {
    const navigate = useNavigate()
    return (
        <div className="w-screen min-h-screen bg-black flex flex-col">
            <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4 py-12 gap-20">
            <div>          
                <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-700 mb-6 drop-shadow-2xl tracking-wider font-serif uppercase">
                Battle Sim
                </h1>
            </div>
             
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          
            {/* General Route */}
            <button onClick={() => navigate("/generals")}><div className="border border-white/10 bg-white/5 p-8 flex flex-col justify-center items-center text-center hover:border-amber-600 transition-colors group cursor-pointer ">
                <h2 className="text-xl font-bold mb-2 text-amber-50">GENERALS</h2>
                <p className="text-sm text-gray-400 mb-6">Add or update Generals</p>
            </div></button>
            {/* Battle Route */}
            <button onClick={() => navigate("/battle")}><div className="border border-white/10 bg-white/5 p-8 flex flex-col justify-center items-center text-center hover:border-amber-600 transition-colors group cursor-pointer">
                <h2 className="text-xl font-bold mb-2 text-amber-50">BATTLE</h2>
                <p className="text-sm text-gray-400 mb-6">Ingest Tactics and simulate Battle.</p>
            </div></button>
            {/* Oracle Route */}
            <button onClick={() => navigate("/oracle")}>
            <div className="border border-white/10 bg-white/5 p-8 flex flex-col justify-center items-center text-center hover:border-amber-600 transition-colors group cursor-pointer">
                <h2 className="text-xl font-bold mb-2 text-amber-50">ORACLE</h2>
                <p className="text-sm text-gray-400 mb-6">Search and Consult battle strategies.</p>
            </div>
            </button>
          </div>
          <div>
            
          </div>
          </div>



        </div>
    )
}