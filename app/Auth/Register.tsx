"use client";

import type { CSSProperties, HtmlHTMLAttributes } from "react";
import { useState } from "react";
import API from "../services/api";
import Link from "next/link";
import axios from "axios";
import { ROUTES } from "../routes";
import { useRouter } from "next/navigation"; 



const authShellStyle: CSSProperties = {
  background:
    "radial-gradient(ellipse 120% 80% at 50% -20%, rgba(13, 110, 253, 0.35), transparent 50%), linear-gradient(160deg, #0d1117 0%, #161b22 45%, #0f172a 100%)",
};



const Register = () => {
  const formData = {
    username: "",
    email: "",
    password: "",
  };
  const [form,setForm] = useState(formData);
  const [error,setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const HandleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const {name,value} = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:value
    }));
    
  };

  const router = useRouter();

  const HandleRegister = async(e?: React.FormEvent) => {
    e?.preventDefault();
    if(isLoading) return;
    setError("")
    if(!form.username ||!form.email ||!form.password){
      setError("All fields are required");
      return;
    }

    setIsLoading(true);
    try {
      const res = await API.post("/users/register",form);
      // success
      router.push(ROUTES.Login);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Request failed");
      } else {
        setError("Something went wrong");
      }
      setIsLoading(false);
    }
  };
  return (
    <div
    className="min-vh-100 d-flex flex-column justify-content-center align-items-center px-3 py-5"
    style={authShellStyle}
  >
    <div
      className="w-100 shadow-lg rounded-4 overflow-hidden border"
      style={{
        maxWidth: 420,
        borderColor: "rgba(255,255,255,0.08)",
        background: "rgba(22, 27, 34, 0.85)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="px-4 pt-5 pb-2 text-center border-bottom border-secondary border-opacity-25">
        <p className="text-uppercase small text-primary fw-semibold letter-spacing mb-2 mb-1">
          Get started
        </p>
        <h1 className="h3 fw-bold text-white mb-1">MyContacts</h1>
        <p className="text-secondary small mb-0">
          Create an account to manage your contacts
        </p>
      </div>

      <form className="p-4 p-md-5 pt-4" onSubmit={HandleRegister}>
        {error && (
          <div className="alert alert-danger py-2 text-center small mb-4 border-0" style={{ backgroundColor: "rgba(220, 53, 69, 0.1)", color: "#ea868f" }}>
            {error}
          </div>
        )}
        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control bg-dark text-white border-secondary"
            id="registerUsername"
            name="username"
            onChange={HandleChange}
            value={form.username}
            placeholder="Username"
            autoComplete="username"
          />
          <label htmlFor="registerUsername" className="text-secondary">
            Username
          </label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control bg-dark text-white border-secondary"
            id="registerEmail"
            name="email"
            onChange={HandleChange}
            value={form.email}
            placeholder="name@example.com"
            autoComplete="email"
          />
          <label htmlFor="registerEmail" className="text-secondary">
            Email
          </label>
        </div>

        <div className="form-floating mb-4">
          <input
            type="password"
            className="form-control bg-dark text-white border-secondary"
            id="registerPassword"
            name="password"
            onChange={HandleChange}
            value={form.password}
            placeholder="Password"
            autoComplete="new-password"
          />
          <label htmlFor="registerPassword" className="text-secondary">
            Password
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary w-100 py-2 fw-semibold rounded-3 shadow-sm d-flex justify-content-center align-items-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
              <span role="status">Creating account...</span>
            </>
          ) : (
            "Create account"
          )}
        </button>
      </form>

      <div className="px-4 pb-4 text-center small text-secondary">
        Already have an account?{" "}
        <Link
          href={ROUTES.Login}
          className="link-light text-decoration-none fw-medium"
        >
          Sign in
        </Link>
      </div>
    </div>

    <Link
      href={ROUTES.Home}
      className="mt-4 text-secondary text-decoration-none small d-inline-flex align-items-center gap-1 link-opacity-75-hover"
    >
      <span aria-hidden>←</span> Back to home
    </Link>
  </div>
  )
}

export default Register