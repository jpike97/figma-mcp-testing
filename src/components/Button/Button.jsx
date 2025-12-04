import './Button.scss';

export const Button = ({ children, variant = 'primary', icon, onClick, className = '' }) => {
  return (
    <button className={`btn btn--${variant} ${className}`} onClick={onClick}>
      {children}
      {icon && <span className="btn__icon">{icon}</span>}
    </button>
  );
};
