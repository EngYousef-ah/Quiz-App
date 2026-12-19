export default function Options({
  option,
  index,
  isSelected,
  isCorrect,
  isWrong,
  disabled,
  onSelect,
}) {
  let styleClass = "bg-white hover:bg-white/80";

  if (isCorrect) {
    styleClass = "bg-teal-500 text-white";
  } else if (isWrong) {
    styleClass = "bg-rose-500 text-white";
  } else if (isSelected) {
    styleClass = "bg-amber-300";
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(index)}
      className={`text-xl p-3 rounded-xl text-center text-blue-950 transition duration-75 cursor-pointer ${styleClass}`}
    >
      {option}
      {/* {isWrong && <X color="#c23215" />} */}
    </button>
  );
}
