import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { sitePath } from "@/data/profile";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">This page is no longer available.</p>
        <a href={sitePath()} className="text-primary underline hover:text-primary/90">
          View the portfolio
        </a>
      </div>
    </main>
  );
};

export default NotFound;
