export const Button = ({ text, onClick }) => {
  return (
    <button onClick={onClick} type="text">
      {text}
    </button>
  );
};
