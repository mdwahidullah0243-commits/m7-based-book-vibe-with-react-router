import { NavLink } from "react-router";

const NavItem = ({ item }) => {
    const {content, path} = item;

    return (
        <li>
            <NavLink to={path} className={({ isActive }) => `text-lg font-medium ${isActive ? 'border border-green-600 text-green-600 rounded-lg' : 'text-slate-600'}`}>
                {content}
            </NavLink>
        </li>
    );
};

export default NavItem;