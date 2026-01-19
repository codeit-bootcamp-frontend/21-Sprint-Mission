import { NavLink, useLocation } from "react-router-dom";
import logoImg from "../assets/logo.png";
import smallLogoImage from "../assets/favicon.png";
import profileImg from "../assets/profile.png";

function Nav() {
  const location = useLocation();
  const linkStyle = "cursor-pointer py-5 px-4 text-2lg-bold";
  const isItemsActive =
    location.pathname === "/items" || location.pathname === "/additem";

  return (
    <nav className="flex items-center justify-between px-4 md:px-6 lg:px-50 border-b border-gray-20">
      <div className="flex items-center gap-2 md:gap-8">
        <NavLink to="/">
          <img src={logoImg} alt="판다마켓로고" className="hidden md:block" />
          <img
            src={smallLogoImage}
            alt="판다마켓로고"
            className="block md:hidden"
          />
        </NavLink>
        <div className="flex items-center">
          <NavLink
            to="/community"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? "text-primary-100" : "text-gray-600"}`
            }
          >
            자유게시판
          </NavLink>
          <NavLink
            to="/items"
            className={`${linkStyle} ${isItemsActive ? "text-primary-100" : "text-gray-600"}`}
          >
            중고마켓
          </NavLink>
        </div>
      </div>
      <div className="rounded-full cursor-pointer">
        <img src={profileImg} alt="" />
      </div>
    </nav>
  );
}

export default Nav;
