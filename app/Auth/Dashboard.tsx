"use client";

import { useEffect, useState } from "react";
import API from "../services/api";
import axios from "axios";
import Navbar from "../parts/Navbar";
import { useRouter } from "next/navigation";
import { Contact } from "../types/index";
import { ROUTES } from "../routes";
import styles from "../contacts/page.module.css";

const Dashboard = () => {
  const formData = {
    name: "",
    email: "",
    phone: ""
  }
  const [hovered, setHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [count,setCount] = useState<number>(0);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [form, setForm] = useState(formData);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push(ROUTES.Dashboard);
      return;
    }
    fetchData();
  },[]);

  const fetchData = async() => {
    try {
      const res = await API.get("/contacts");
      setCount(res.data.length);
    } catch (err) {
      console.error("Error fetching contacts:", err);
    }
    // const res = await API.get("/contacts");
    // setCount(res.data.length);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  };

  const addContact = async () => {
    try {
      const res = await API.post("/contacts", form);
      setForm(formData);
      fetchData();
      setError("");
      setIsModalOpen(false);
      
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Request failed");
      } else {
        setError("Something went wrong");
      }
    }
  };

  return (
    <>
      <Navbar />
      {!isModalOpen && error && (
            <div className={styles.errorMessage} style={{ marginBottom: '20px' }}>
              {error}
            </div>
          )}

          {isModalOpen && (
            <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
              <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                  <h3 className={styles.modalTitle}>Add New Contact</h3>
                  <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
                <div className={styles.modalForm}>
                  {error && <div className={styles.errorMessage}>{error}</div>}
                  <input className={styles.inputField} name="name" value={form.name} onChange={handleChange} placeholder="Name" />
                  <input className={styles.inputField} name="email" value={form.email} onChange={handleChange} placeholder="Email" />
                  <input className={styles.inputField} name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
                  <div className={styles.modalActions}>
                    <button className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button className={styles.primaryBtn} onClick={addContact}>Save Contact</button>
                  </div>
                </div>
              </div>
            </div>
          )}
      <div 
        style={{
          minHeight: 'calc(100vh - 56px)', 
          background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
          paddingTop: '3rem',
          paddingBottom: '3rem'
        }}
      >
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <h1 style={{ fontWeight: 800, color: '#2c3e50', margin: 0, fontSize: '2.5rem', letterSpacing: '-0.5px' }}>
                Dashboard
              </h1>
              <p style={{ color: '#7f8c8d', fontSize: '1.1rem', marginTop: '0.5rem', marginBottom: 0 }}>
                Welcome back! Here's an overview of your contacts.
              </p>
            </div>
            <div>
              <button 
                className="btn border-0 py-2 px-4 shadow-sm"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  borderRadius: '50px',
                  fontWeight: 600,
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                onClick={() => {
                  setIsModalOpen(true);
                  setError("");
                  setForm(formData);
                }}
              >
                + New Contact
              </button>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div 
                className="card border-0 shadow-sm h-100"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  transform: hovered ? 'translateY(-5px)' : 'none',
                  boxShadow: hovered ? '0 15px 30px rgba(0,0,0,0.1)' : '0 5px 15px rgba(0,0,0,0.05)',
                  overflow: 'hidden'
                }}
              >
                <div 
                  style={{
                    height: '6px',
                    background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
                    width: '100%'
                  }}
                />
                <div className="card-body p-4 d-flex flex-column align-items-center justify-content-center text-center">
                  <div 
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: '#e0f7fa',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem'
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00abc0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h5 style={{ color: '#95a5a6', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Total Contacts</h5>
                  <h2 style={{ color: '#2c3e50', fontSize: '3rem', fontWeight: 800, margin: '0.5rem 0 0 0' }}>{count}</h2>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div 
                className="card border-0 shadow-sm h-100"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
              >
                <div 
                  style={{
                    height: '6px',
                    background: 'linear-gradient(90deg, #fbc2eb 0%, #a6c1ee 100%)',
                    width: '100%'
                  }}
                />
                <div className="card-body p-4 d-flex flex-column align-items-center justify-content-center text-center opacity-75">
                  <div 
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: '#f3e5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem'
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ab47bc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                  </div>
                  <h5 style={{ color: '#95a5a6', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Pending Sync</h5>
                  <h2 style={{ color: '#2c3e50', fontSize: '3rem', fontWeight: 800, margin: '0.5rem 0 0 0' }}>0</h2>
                </div>
              </div>
            </div>

            <div className="col-md-12 col-lg-4">
              <div 
                className="card border-0 shadow-sm h-100"
                style={{
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                  color: '#1a4a38',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <div 
                  style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '100px',
                    height: '100px',
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '50%'
                  }}
                />
                <div className="card-body p-4 d-flex flex-column justify-content-center position-relative">
                  <h4 style={{ fontWeight: 800, marginBottom: '0.5rem', fontSize: '1.4rem' }}>You're all set!</h4>
                  <p style={{ opacity: 0.8, lineHeight: 1.5, marginBottom: '1.5rem', fontWeight: 500 }}>
                    Keep growing your network by adding new contacts today.
                  </p>
                  <button 
                    className="btn border-0 py-2 px-4 shadow-sm w-100"
                    style={{
                      background: 'white',
                      color: '#1a4a38',
                      borderRadius: '8px',
                      fontWeight: 700,
                      transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    View Network
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard