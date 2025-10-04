import { Link } from "react-router";

export default function PageNotFound() {
    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link to="/">Go to Home</Link>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        </div>
    )
}