import close from '../assets/close.svg';

interface ChipProps {
    label: string;
    removable?: boolean;
    onRemove?: () => void;
    colorScheme?: 'default' | 'blue' | 'green' | 'yellow' | 'red';
}



function Chip({ label, removable = false, onRemove, colorScheme = 'default'}: ChipProps) {
    
    const getColors = () => {
        switch (colorScheme) {
            case 'blue':
                return { text: 'text-blue-800', dot: 'bg-blue-600'};
            case 'green':
                return { text: 'text-green-800', dot: 'bg-green-600'};
            case 'yellow':
                return { text: 'text-yellow-500', dot: 'bg-yellow-300'};
            case 'red':
                return { text: 'text-red-800', dot: 'bg-red-600'};
            case 'default':
            default:
                return { text: 'text-black', dot: null };
        }
        
    };

    const colors = getColors();

    return (
        <div className={`group inline-flex items-center border gap-0.5 px-2.5 rounded-full border-[#CCCCCC] ${colors.text} bg-white text-sm hover:bg-white transition-colors`}>
            {colors.dot && (
                <span className={`w-2.5 h-2.5 rounded-full mr-0.5 ${colors.dot}`}></span>

            )}
            {label}
            {removable && onRemove && (
                <button
                    className="-mr-2.5 group-hover:bg-gray-100 rounded-full p-1 hover:bg-gray-300 bg-transparent active:bg-transparent focus:ring-2 focus:ring-blue-600 focus:outline-0 focus:bg-gray-300 transition-colors active:ring-transparent"
                    onClick={(e) => {
                        onRemove();
                        e.currentTarget.blur();
                    }}
                >
                    <img src={close} alt="X" className="w-3" />
                </button>
            )}
        </div>
    );
}
export default Chip;