export const Button = ({ text, onClick, type, className }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={`className="w-full py-3 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-700 transition-colors ${className}`}
    >
      {text}
    </button>
  );
};
