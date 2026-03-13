import axios from "axios"
import { useLoaderData } from "react-router-dom";
import { Card } from "./components/cards/Tactic_card";
import { useState } from "react";

export const loader = async () => {
    const response = await fetch("http://127.0.0.1:8000/people/")
    return response.json()
}


export const People = () => {
    const [result,setResult] = useState<any>([])
    const data = useLoaderData<typeof loader>()
    const people = data.Stored_Data
    
    const random  = async (amount:number) => {
        const response = await axios.post(`http://127.0.0.1:8000/vector/random?amount=${amount}`)
        console.log(response.data)
        setResult(response.data.documents)
    }
    return (
        <>
            {Object.entries(people).map(([id, person]: [string, any]) => (
            <div key={id}>
                <strong>{id}</strong> - {person.name}: {person.description}
            </div>
            ))}
            <button onClick={() => random(5)}>Try</button>

            
            {result.map((description:string) => (
                <div>
                    {description}
                </div>
            ))}
            <button onClick={() => random(5)}>Try</button>

            <Card/>
        </>
    )
}