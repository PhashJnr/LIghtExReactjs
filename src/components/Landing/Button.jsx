function Button({ text, customStyle, style }) {
  return (
    <button style={style} className={` ${customStyle}`}>
      {text}
    </button>
  );
}

export default Button;
