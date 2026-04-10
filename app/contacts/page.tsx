"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../parts/Navbar";
import API from "../services/api";
import { Contact } from "../types/index";
import { useRouter } from "next/navigation";
import { ROUTES } from "../routes";
import styles from "./page.module.css";

const Contacts = () => {
  const formData = {
    name: "",
    email: "",
    phone: ""
  }
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState(formData);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push(ROUTES.Login);
    fetchContacts()
  }, []);

  const fetchContacts = async () => {
    const res = await API.get<Contact[]>("/contacts");
    setContacts(res.data);
  };

  const addContact = async () => {
    try {
      const res = await API.post("/contacts", form);
      setForm(formData);
      setError("");
      setIsModalOpen(false);
      fetchContacts();
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Request failed");
      } else {
        setError("Something went wrong");
      }
    }
  };

  const deleteContact = async(id:string) => {
    setDeletingId(id);
    try {
      await API.delete(`/contacts/${id}`);
      setError("");
      fetchContacts();
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Failed to delete contact");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setDeletingId(null);
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  };

  return (
    <>
      <Navbar />
      <div className={styles.pageContainer}>
        <div className={styles.mainContent}>
          <div className={styles.headerActions}>
            <div className={styles.headerTitles}>
              <h2 className={styles.title}>Contacts</h2>
              <p className={styles.subtitle}>Manage your personal and professional connections</p>
            </div>
            <button className={styles.primaryBtn} onClick={() => {
              setIsModalOpen(true);
              setError("");
              setForm(formData);
            }}>
              + Add Contact
            </button>
          </div>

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

          <div className={styles.tableContainer}>
            <table className={styles.contactsTable}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {contacts.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <div className={styles.nameCell}>
                        <div className={styles.avatar}>U</div>
                        {c.name}
                      </div>
                    </td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td className={styles.actionCell}>
                      <button className={styles.dangerBtn} onClick={() => deleteContact(c._id)} disabled={deletingId === c._id}>
                        {deletingId === c._id ? (
                           <span>Deleting...</span>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h18"></path>
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                            </svg>
                            <span>Delete</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contacts;