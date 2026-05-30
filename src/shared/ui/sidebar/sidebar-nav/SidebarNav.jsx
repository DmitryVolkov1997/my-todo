import styles from './SidebarNav.module.scss'
import {navLinks} from "@/shared/ui/sidebar/navLinks.js";
import {NavLink} from "react-router";
import cn from 'clsx'

const SidebarNav = () => {
    return (
        <ul className={styles.list}>
            {
                navLinks.map(({id, to, label, icon: Icon}) => (
                    <li className={styles.item} key={id}>
                        <NavLink className={({isActive}) => cn(styles.link, {
                            [styles.linkActive]: isActive
                        })} to={to}>
                            <Icon size={20}/>
                            {label}
                        </NavLink>
                    </li>
                ))
            }
        </ul>
    );
};

export default SidebarNav;