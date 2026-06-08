import Link from "next/link";
export default function Navbar(){
    return(
    <div className="nav-container">
        <nav className="nav-links">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/search" className="nav-link">Search</Link>
        </nav>
    </div>
    );
}