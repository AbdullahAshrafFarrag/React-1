import reactLogo from "./assets/react.svg";

function Header() {
  return (
    <>
      <div className="headercom">
        <img src={reactLogo} className="logo react" alt="React logo" />
        <p className="">ReactFacts</p>
      </div>
    </>
  );
}

export default Header;
