import { Link, Outlet } from "react-router";
import './service.css';

export default function Service() {
    return (
        <div className="servicecontainer">
            <h1>Our Services</h1>
            <div className="links">
                <Link to="website-development">Website developement</Link>
                <Link to="app-development">App developement</Link>
                <Link to="software-development">Software developement</Link>
                <Link to="digital-marketing">Digital Marketing</Link>
            </div>
            <Outlet></Outlet>
        </div>
    );
}