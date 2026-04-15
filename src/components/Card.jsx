const Card = ({ children, className = '', style = {} }) => (
  <div
    className={`bg-white border-8 border-black ${className}`}
    style={{ borderRadius: 0, ...style }}
  >
    {children}
  </div>
);

export default Card;
