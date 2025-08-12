function Button({ text, customStyle, onClick, onChange, src, alt }) {
  return (
    <button
      onChange={onChange}
      onClick={onClick}
      className={`cursor-pointer dark:bg-[#8e8e93] bg-[#652D90] ${customStyle}`}
    >
      <img src={src} alt={alt} /> {text}
    </button>
  );
}

export default Button;
