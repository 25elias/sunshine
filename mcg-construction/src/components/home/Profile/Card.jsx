
export const Card = ({highlight, idx}) => {
    return(
        <div id={idx} className="w-30 bg-white p-4 border-5 border-amber-400 text-start body-text">
            <p className="flex items-center">{highlight.numb} <span>{highlight.icon}</span></p>
            <span>{highlight.detail}</span>
        </div>
    )
};

