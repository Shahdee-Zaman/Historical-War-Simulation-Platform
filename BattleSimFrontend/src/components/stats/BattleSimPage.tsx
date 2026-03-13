import { Card } from "../cards/Tactic_card"
import { useContext, useEffect, useState } from "react";
import { BattleContext } from "../Context";
import { useNavigate } from "react-router-dom";
import axios from "axios";



export const BattlePage = ()=> {

    const navigate = useNavigate()

    const typeImages: { [key: string]: string } = {
        cavalry: '/horse.webp',
        siege: '/siege.jpg',
        naval: '/marine-ships.webp',
    };

    const {
        cavalry,
        naval,
        military
    }  = useContext(BattleContext);

    const [enemy, setEnemy] = useState<string>()
    const [enemyType, setEnemyType] = useState<string>()
    const [battleResult, setBattleResult] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);

    const [allies, setAllies] = useState([
        { description: '', type: '' },
        { description: '', type: '' },
        { description: '', type: '' }
    ]);

    const get_tactics = async (amount:number) => {
        const response = await axios.post(`http://127.0.0.1:8000/vector/random?amount=${amount}`)
        const data = response.data
        return  data
    }

    const handleAllyPick = async (ally: { type: string; description: string }) => {
        if (!enemy || !enemyType) return;

        try {
            setLoading(true);

            const response = await axios.post(
                "http://127.0.0.1:8000/empires/tactics-battle",
                {
                    enemy: {
                        type: enemyType,
                        description: enemy
                    },
                    ally: {
                        type: ally.type,
                        description: ally.description
                    },
                    stats: {
                        cavalry,
                        naval,
                        military
                    }
                }
            );

            // assuming backend returns { result: "5-7 sentence text..." }
            setBattleResult(response.data.result);
            console.log(response.data)
            setShowResult(true);

        } catch (err) {
            console.error("Battle error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Call 1
        get_tactics(1).then(res => {
        setEnemy(res.documents[0]);
        setEnemyType(res.metadatas[0].type);
        console.log(res)
        });
        
        // Call 2
        get_tactics(3).then(res => {
        setAllies(res.documents.map((doc: string, i: number) => ({
            description: doc,
            type: res.metadatas[i].type
        })));
        });
    }, []);

    return (
        <div className="flex flex-col h-screen bg-gray-800">
            <div className="flex flex-row flex-1">
                <button onClick={() => navigate("/battle")} className="flex-1 border-2 border-solid flex flex-col text-4xl justify-evenly text-orange-700 bg-amber-100">
                    <h1> Cavalry: {cavalry}</h1>
                    <h1> Naval: {naval}</h1>
                    <h1> Military: {military}</h1>
                </button>
                <div className=" flex flex-4  border-5 border-solid justify-center items-center">
                    <Card name={enemyType} description={enemy} url={typeImages[enemyType || 'default']}/>
                </div>
            </div>
            <div>
            </div>
            <div className="flex flex-row justify-evenly flex-1">
                {allies.map((ally, index) => (
                <button
                    key={index}
                    onClick={() => handleAllyPick(ally)}
                    className="transition transform hover:border-amber-300"
                >
                    <Card
                        name={ally.type}
                        description={ally.description}
                        url={typeImages[ally.type]}
                    />
                </button>
            ))}
            </div>
            {showResult && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
                    <div className="bg-amber-100 p-8 rounded-xl shadow-2xl w-2/3 max-w-3xl text-lg text-gray-800">
                        
                        {loading ? (
                            <p>Battle in progress...</p>
                        ) : (
                            <>
                                <p className="whitespace-pre-line">
                                    {battleResult}
                                </p>

                                <div className="flex justify-center mt-6">
                                    <button
                                        onClick={() => setShowResult(false)}
                                        className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                                    >
                                        Close
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}