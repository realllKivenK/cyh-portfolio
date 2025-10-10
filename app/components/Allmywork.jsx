const Works = ({ preview, name, className = "" }) => {
    return (
        <div className={`flex flex-col items-center ${className ?? ""}`}>
            <div className="w-full  rounded-[5px] overflow-hidden">
                <img src={preview} alt={name} width={300} height={300} />
            </div>
            <span className="mt-2 text-xs text-center text-black whitespace-pre-line leading-4">
                {name}
            </span>
        </div>
    )
}

export default Works;