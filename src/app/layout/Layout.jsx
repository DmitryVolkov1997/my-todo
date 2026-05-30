import styles from './Layout.module.scss'
import Sidebar from "@/shared/ui/sidebar/Sidebar.jsx";
import Container from "@/shared/container/Container.jsx";

const Layout = ({children}) => {
    return (
        <div className={styles.layout}>
            <Sidebar/>

            <main>
                <Container>
                    {children}
                </Container>
            </main>
        </div>
    );
};

export default Layout;