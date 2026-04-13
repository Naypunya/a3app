/*********************************************************************************
 * BTI425 – Assignment 3
 *
 * I declare that this assignment is my own work in accordance with Seneca's
 * Academic Integrity Policy:
 *
 * https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *
 * Name: Ishraq Anjum Naypunya Student ID: 168548220 Date: 12 April 2026
 *
 * Vercel App (Deployed) Link:
 *
 ********************************************************************************/
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/login");
  }, []);

  return null;
}
