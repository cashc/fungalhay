import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="container py-5 text-center">
      <title>Page not found | Fun Gal Hay</title>
      <h1 className="display-5">This page has gone back to the soil</h1>
      <p className="lead">We couldn't find what you were looking for.</p>
      <Link to="/" className="btn btn-primary">
        Go to the home page
      </Link>
    </div>
  );
}
