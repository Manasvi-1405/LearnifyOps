
import { useEffect, useState } from "react";

export function createRouteHelpers({
  navItems,
  getUniversityByPath,
  getCertificationByPath
}) {

  const allowedPaths = new Set(
    navItems.map(([, path]) => path)
  );

  const normalisePath = (pathname) => {
    const clean = pathname.replace(/\/$/, "") || "/";

    if (allowedPaths.has(clean)) return clean;

    if (getUniversityByPath?.(clean)) return clean;

    if (getCertificationByPath?.(clean)) return clean;

    if (clean.startsWith("/certification/")) return clean;

    return "/";
  };

  return function useRoute(initialPath = "/") {

    const [path, setPath] = useState(
      () => normalisePath(initialPath)
    );

    useEffect(() => {
      const syncRoute = () => {
        setPath(
          normalisePath(window.location.pathname)
        );
      };

      syncRoute();

      window.addEventListener("popstate", syncRoute);

      return () => {
        window.removeEventListener("popstate", syncRoute);
      };
    }, []);

    const navigate = (to) => {
      const next = normalisePath(to);

      if (next !== path) {
        window.history.pushState({}, "", next);
        setPath(next);
      }

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });
    };

    return { path, navigate };
  };
}
