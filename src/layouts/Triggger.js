const Triggger = ({ open }) => {
  return (
    <a
      href="#"
      className="menu_trigger"
      onClick={(event) => {
        event.preventDefault();
        open();
      }}
    >
      <span className="text">Menu</span>
      <span className="hamb">
        <span />
        <span />
        <span />
      </span>
    </a>
  );
};

export default Triggger;
