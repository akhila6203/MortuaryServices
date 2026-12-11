import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle.js";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="section-y">
      <div className="container-x text-center">
        <p className="font-display text-7xl font-bold text-brand-500">404</p>
        <h1 className="mt-4 text-3xl font-semibold">This page could not be found</h1>
        <p className="mt-3 text-slate-600">The link may be old or the page may have moved.</p>
        <Link to="/" className="btn-primary mt-8">Go to Home</Link>
      </div>
    </section>
  );
}
