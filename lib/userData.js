import { getToken } from "@/lib/authenticate";

export async function getFavourites() {
  const res = await fetch("http://localhost:8080/api/user/favourites", {
    method: "GET",
    headers: {
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.status === 200) {
    return await res.json();
  }

  return [];
}

export async function addToFavourites(id) {
  const res = await fetch(`http://localhost:8080/api/user/favourites/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.status === 200) {
    return await res.json();
  }

  return [];
}

export async function removeFromFavourites(id) {
  const res = await fetch(`http://localhost:8080/api/user/favourites/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.status === 200) {
    return await res.json();
  }

  return [];
}
