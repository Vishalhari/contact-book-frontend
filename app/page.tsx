import Link from "next/link";
import { ROUTES } from "./routes/index";

export default function Home() {
  return (
    <div className="vh-100 d-flex flex-column justify-content-center align-items-center bg-dark text-white">

    <h1 className="display-3 fw-bold">MyContacts</h1>
    <p className="lead">Simple Contact Manager 🚀</p>

    <div className="mt-4">
      <Link href={ROUTES.Login} className="btn btn-primary me-3">
        Login
      </Link>
      <Link href={ROUTES.Register} className="btn btn-outline-light">
        Register
      </Link>
    </div>

  </div>
  );
}
