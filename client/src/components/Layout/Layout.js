import { Link, useLocation, useNavigate } from "react-router-dom";
import { userMenu } from "./Menus/UserMenu";
import { toast } from "react-toastify";
import "../../styles/Layout.css";

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h4 className="logo">JobPortal</h4>
        <ul>
          {userMenu.map((menu) => (
            <li
              key={menu.path}
              className={location.pathname === menu.path ? "active" : ""}
            >
              <Link to={menu.path}>
                <i className={menu.icon}></i>
                <span>{menu.name}</span>
              </Link>
            </li>
          ))}
          <li onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Logout</span>
          </li>
        </ul>
      </aside>

      <main className="content">{children}</main>
    </div>
  );
};

export default Layout;
