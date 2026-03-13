import './Tactic_card.css'

interface Card {
  name?:string
  url?:string
  description?:string
}

// Cards for Tactics Designed
// 
/** 
 * Create a Card containing Tactics from ChromaDB. 
 * @param name - Empire name
 * @param url - Tactic type Image
 * @param description - Siege Tactic description
*/
const TacticsCard:React.FC<Card> = ({name, url, description}: Card) => {

    return (
      <div className='card'>
        <p>{name?? "Header"}</p>
        <img className='' src={url || "/marine-ships.webp"} alt='naval-warfare'></img>
        <p>{description ?? 'Description'}</p>
      </div>
    )
}

export function Card ({name, url, description}:Card) {

  return (
    // Starting hand with three | any amount of card
    <>
      <TacticsCard name={name} url={url} description={description}/>
    </>
  );
}
