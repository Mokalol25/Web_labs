export default function PrimaryButton({ children, onClick, className = "", style = {} }) {
  return (
    <button 
      className={`btn ${className}`} 
      onClick={onClick} 
      style={style}
    >
      {children}
    </button>
  );
}