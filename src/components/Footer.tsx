import { Link } from "react-router";
import { contact, site } from "../lib/content";
import Logo from "./Logo";
import ProfileLinks from "./ProfileLinks";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <Link
              to="/"
              className="d-inline-flex align-items-center gap-2 h4 link-light text-decoration-none"
            >
              <Logo />
              {site.title}
            </Link>
            <p className="mt-2 mb-1">{site.subtitle}</p>
            <p className="mb-0">{site.location}</p>
          </div>
          <div className="col-md-7">
            <p className="mb-2 fw-semibold">{site.footerNote}</p>
            <p className="mb-3">
              <a href={`mailto:${contact.email}`} className="link-light">
                {contact.email}
              </a>
            </p>
            <ProfileLinks links={site.profileLinks} variant="light" />
          </div>
        </div>
        <p className="small mt-4 mb-0 opacity-75">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
