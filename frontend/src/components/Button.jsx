export default function Button({ label, onClick }) {
    return (
        <button
            type="button"
            className="w-full p-5 text-white bg-gray-800 hover:bg-gray-900 rounded-lg text-sm me-2 mb-2"
            onClick={onClick}
        >
            {label}
        </button>
    );
}