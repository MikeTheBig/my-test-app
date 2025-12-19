import close from '../assets/close.svg';

interface ChipProps {
    label: string;
    removable?: boolean;
    onRemove?: () => void;
}

function Chip({ label, removable = false, onRemove}: ChipProps) {
    return (
        <div className=" group inline-flex items-center border gap-1 border-[#CCCCCC] px-3 rounded-full bg-white text-sm text-black hover:bg-white transition-colors">
            {label}
            {removable && onRemove && (
                <button
                    className="-mr-3 group-hover:bg-gray-100 rounded-full p-1 hover:!bg-gray-300 bg-transparent active:bg-transparent focus:ring-2 focus:ring-blue-600 focus:outline-none focus:bg-gray-300 transition-colors"
                    onClick={onRemove}
                >
                    <img src={close} alt="close" className="w-3" />
                </button>
            )}
        </div>
    );
}
export default Chip;