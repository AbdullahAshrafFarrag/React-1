import reactLogo from "./img/reactjs-icon 2@2x.png";

function Content() {
  return (
    <>
      <div className="contentcomp">
        <h1>Fun facts about React</h1>
        <ul>
          <li>Was first released in 2013</li>
          <li>Was originally created by Jordan Walke</li>
          <li>Has well over 200K stars on GitHub</li>
          <li>Is maintained by Meta</li>
          <li>Powers thousands of enterprise apps, including mobile apps</li>
        </ul>
        <img
          src={reactLogo}
          className="logo react"
          alt="React logo"
        />
      </div>
    </>
  );
}

export default Content;
