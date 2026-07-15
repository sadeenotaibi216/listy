function Button({ children, className = "", onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-lg border border-gray-400 px-4 py-2 dark:border-gray-600 ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
