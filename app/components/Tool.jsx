const Tool = ({ icon, name, className = "" }) => {
    return (
        <div className={`flex flex-col items-center ${className ?? ""}`}>
            <div className="w-11 h-11 rounded-[5px] overflow-hidden bg-black/20 flex items-center justify-center ">
                <img src={icon} alt={name} width={44} height={44} />
            </div>
            <span className="mt-2 text-xs text-center text-gray-100 whitespace-pre-line leading-4">
                {name}
            </span>
        </div>
    );
};

export default Tool;