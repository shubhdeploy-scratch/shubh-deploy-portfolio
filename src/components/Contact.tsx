'use client';

import { useState } from 'react';
import { useView } from '@/context/ViewContext';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { contactData } from '@/data/ContactData';

// Import the two separate views
import BusinessContact from './business/BusinessContact';
import DeveloperContact from './developer/DeveloperContact';

export default function Contact() {
  const { mode } = useView();
  
  // --- LOGIC START ---
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'new'
      });
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error("Error submitting form: ", err);
      setError("Failed to send. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  // --- LOGIC END ---

  // Common Props to pass down
  const formProps = {
    formData,
    setFormData,
    handleSubmit,
    isSubmitting,
    isSent,
    setIsSent,
    error
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden transition-colors duration-500">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {mode === 'business' ? (
           <>
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
           </>
        ) : (
           <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-green-500/5 rounded-full blur-[120px]"></div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {mode === 'business' ? (
          <BusinessContact data={contactData.business} {...formProps} />
        ) : (
          <DeveloperContact data={contactData.developer} {...formProps} />
        )}
      </div>
    </section>
  );
}