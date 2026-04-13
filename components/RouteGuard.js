import { useRouter } from "next/router";
import { useEffect, useState, useCallback } from "react";
import { isAuthenticated } from "@/lib/authenticate";
import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";
import { getFavourites } from "@/lib/userData";

const PUBLIC_PATHS = ["/login", "/register", "/about"];

export default function RouteGuard(props) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [, setFavouritesList] = useAtom(favouritesAtom);

  const updateAtom = useCallback(async () => {
    if (isAuthenticated()) {
      const favs = await getFavourites();
      setFavouritesList(favs);
    }
  }, [setFavouritesList]);

  const authCheck = useCallback(
    async (url) => {
      const path = url.split("?")[0];
      const isPublicPage = PUBLIC_PATHS.includes(path);

      if (!isPublicPage && !isAuthenticated()) {
        setAuthorized(false);
        router.push("/login");
        return;
      }

      await updateAtom();
      setAuthorized(true);
    },
    [router, updateAtom],
  );

  useEffect(() => {
    authCheck(router.pathname);

    const hideContent = () => setAuthorized(false);

    router.events.on("routeChangeStart", hideContent);
    router.events.on("routeChangeComplete", authCheck);

    return () => {
      router.events.off("routeChangeStart", hideContent);
      router.events.off("routeChangeComplete", authCheck);
    };
  }, [router, authCheck]);

  return authorized ? props.children : null;
}
