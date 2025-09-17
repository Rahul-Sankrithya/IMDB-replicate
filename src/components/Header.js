import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="headeritems">
      <div className="header">
        <Link to="/">
          <span>MOVIE LIST</span>
        </Link>
        <Link to="/Addmovie">
          <span>ADD MOVIE</span>
        </Link>
        <Link to="/watchList"><span>WATCHLIST</span></Link>
      </div>
    </div>
  );
};

export default Header;
