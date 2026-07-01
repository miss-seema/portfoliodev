'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ContactSection.module.scss';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState<FormState>(initialState);
  const [status, setStatus] = useState<string>('');
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const nextErrors: Partial<FormState> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email address.';
    if (!formData.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!formData.message.trim()) nextErrors.message = 'Write a message to send.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('');

    if (!validate()) return;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        setStatus(error?.error || 'Message failed to send.');
        return;
      }

      setFormData(initialState);
      setStatus('Message sent successfully. I will reply soon.');
    } catch (error) {
      setStatus('Unable to send message right now.');
    }
  };

  return (
    <section className={styles.contact} id="contact">
      <div className="container py-5">
        <div className="row gy-5">
          <div className="col-lg-5">
            <motion.div
              className={styles.infoCard}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className={styles.sectionLabel}>Contact</p>
              <h2 className={styles.heading}>Let’s build something great together.</h2>
              <p className={styles.text}>Ready to turn your ideas into polished digital products. Send a message to discuss your next website or app.</p>
              <div className={styles.contactList}>
                <div>
                  <strong>Email</strong>
                  <p>seema.dev@gmail.com</p>
                </div>
                <div>
                  <strong>Phone</strong>
                  <p>+91 98765 43210</p>
                </div>
                <div>
                  <strong>Location</strong>
                  <p>India</p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="col-lg-7">
            <motion.form
              className={styles.form}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} />
                  {errors.name && <span className={styles.error}>{errors.name}</span>}
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" className="form-control" value={formData.email} onChange={handleChange} />
                  {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" className="form-control" value={formData.subject} onChange={handleChange} />
                  {errors.subject && <span className={styles.error}>{errors.subject}</span>}
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={6} className="form-control" value={formData.message} onChange={handleChange} />
                  {errors.message && <span className={styles.error}>{errors.message}</span>}
                </div>
                <div className="col-12 d-flex flex-column gap-3">
                  <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
                  {status && <p className={styles.status}>{status}</p>}
                </div>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
