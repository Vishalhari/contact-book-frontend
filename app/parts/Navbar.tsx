"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "../routes";

const Navbar = () => {
  const router = useRouter();
  const logout = () => {
    localStorage.removeItem("token");
    router.push(ROUTES.Login);
  }
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link href={ROUTES.Dashboard} className="navbar-brand">
        MyContacts
      </Link>

      <div>
        <Link href={ROUTES.Dashboard} className="btn btn-outline-light me-2">
          Dashboard
        </Link>

        <Link href={ROUTES.Contacts} className="btn btn-outline-light me-2">
          Contacts
        </Link>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar