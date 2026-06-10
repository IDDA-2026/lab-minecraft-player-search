import Link from "next/link";
import styles from "./Navbar.module.css"

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <Link href={"/"} className={styles.navbarLink}>Home</Link>
            <Link href={"/about"} className={styles.navbarLink}>About</Link>
            <Link href={"/search"} className={styles.navbarLink}>Search</Link>
        </nav>
    );
}