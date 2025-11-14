import { BsSquareFill, BsSquare } from "react-icons/bs";

function FilterButton({ children, onClick, className, selected }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 cursor-pointer ${
        selected ? "text-accent" : "hover:text-primary"
      } ${className}`}
    >
      {selected ? <BsSquareFill /> : <BsSquare />}
      <span>{children}</span>
    </button>
  );
}

export default FilterButton;
