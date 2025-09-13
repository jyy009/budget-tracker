export const Button = ({ text, onClick, type, section }) => {
  return (
    <button
      onClick={onClick}
      type={type}
   
      className={`${
        section
          ? section
          : "w-full py-3 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-700 transition-colors"
      }`}
    >
      {text}
    </button>
  );
};
