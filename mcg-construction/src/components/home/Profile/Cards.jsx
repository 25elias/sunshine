import { Card } from "./Card"

export const Cards = ({highlights}) => {
    return(
        <div className="grid grid-cols-2 gap-12 sm:gap-4 lg:px-22">
            {
                highlights.map((highlight ,idx) => {
                    return (
                        <Card highlight={highlight} id={idx}/>
                    )
                })
            }
            
        </div>
    )
}
