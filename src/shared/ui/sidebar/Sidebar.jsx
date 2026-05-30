import styles from './Sidebar.module.scss'
import SidebarNav from "@/shared/ui/sidebar/sidebar-nav/SidebarNav.jsx";

const Sidebar = () => {
    return (
        <div className={styles.sidebar}>
            <SidebarNav/>
        </div>
    );
};

export default Sidebar;