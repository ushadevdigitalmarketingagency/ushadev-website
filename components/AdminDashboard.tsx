'use client';

import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Calendar, User as UserIcon, Phone, Mail, Clock, MessageSquare, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null, user: User) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user.uid,
      email: user.email,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
}

interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  service?: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export default function AdminDashboard({ user }: { user: User }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const results: Appointment[] = [];
      snapshot.forEach(doc => {
        results.push({ id: doc.id, ...doc.data() } as Appointment);
      });
      setAppointments(results);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'appointments', user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const updateStatus = async (id: string, newStatus: Appointment['status']) => {
    try {
      const appointmentRef = doc(db, 'appointments', id);
      await updateDoc(appointmentRef, { status: newStatus, updatedAt: new Date().toISOString() });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `appointments/${id}`, user);
      alert('Failed to update. Check console for details.');
    }
  };

  const deleteAppointment = async (id: string) => {
    if (!confirm('Are you sure you want to delete this appointment?')) return;
    try {
      await deleteDoc(doc(db, 'appointments', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `appointments/${id}`, user);
      alert('Failed to delete. Check console for details.');
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="h-10 w-48 bg-gray-200 animate-pulse rounded-lg bg-opacity-60"></div>
          <div className="h-8 w-24 bg-gray-200 animate-pulse rounded-full bg-opacity-60"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass-card rounded-2xl p-6 relative flex flex-col bg-white border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="h-6 w-20 bg-gray-100 animate-pulse rounded-full"></div>
                <div className="h-4 w-24 bg-gray-100 animate-pulse rounded"></div>
              </div>
              <div className="space-y-6 flex-1">
                <div className="h-6 w-3/4 bg-gray-100 animate-pulse rounded" />
                <div className="space-y-3">
                  <div className="h-4 w-full bg-gray-100 animate-pulse rounded" />
                  <div className="h-4 w-11/12 bg-gray-100 animate-pulse rounded" />
                  <div className="h-4 w-4/6 bg-gray-100 animate-pulse rounded" />
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-[#0A2540]/5 flex gap-2 justify-end">
                <div className="h-9 w-9 bg-gray-100 animate-pulse rounded" />
                <div className="h-9 w-9 bg-gray-100 animate-pulse rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[#0A2540]">Appointments</h1>
        <div className="text-sm font-semibold text-[#0066FF] bg-[#0066FF]/10 px-4 py-2 rounded-full">
          Total: {appointments.length}
        </div>
      </div>

      {appointments.length === 0 ? (
        <div className="glass-panel p-16 text-center rounded-2xl text-[#0A2540]/60">
          <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg">No appointments requested yet.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {appointments.map((apt) => (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card rounded-2xl p-6 relative flex flex-col hover:shadow-xl transition-shadow bg-white"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(apt.status)}`}>
                    {apt.status}
                  </span>
                  <div className="text-xs text-[#0A2540]/40 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(apt.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#0A2540] flex items-center gap-2">
                       <UserIcon className="w-4 h-4 text-[#0066FF]" /> {apt.name}
                    </h3>
                  </div>
                  
                  <div className="space-y-2 text-sm text-[#0A2540]/70">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#0A2540]/40 shrink-0" />
                      <a href={`mailto:${apt.email}`} className="hover:text-[#0066FF] truncate">{apt.email}</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#0A2540]/40 shrink-0" />
                      <a href={`tel:${apt.phone}`} className="hover:text-[#0066FF]">{apt.phone}</a>
                    </div>
                    <div className="flex items-center gap-2 text-[#0A2540] font-semibold mt-2 pt-2 border-t border-[#0A2540]/5">
                      <Calendar className="w-4 h-4 text-[#0066FF] shrink-0" />
                      Requested Date: {new Date(apt.date).toLocaleDateString()}
                    </div>
                    {apt.service && (
                      <div className="font-semibold text-[#0066FF] mt-1 text-xs uppercase tracking-wider">
                         Service: {apt.service}
                      </div>
                    )}
                  </div>
                  
                  {apt.message && (
                    <div className="bg-[#0A2540]/5 rounded-xl p-3 text-sm text-[#0A2540]/80 italic relative mt-4">
                       <MessageSquare className="w-3 h-3 absolute top-3 left-3 text-[#0A2540]/30" />
                       <p className="pl-5 leading-relaxed">{apt.message}</p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#0A2540]/10 flex flex-wrap gap-2 justify-end">
                  {apt.status === 'pending' && (
                    <button onClick={() => updateStatus(apt.id, 'confirmed')} className="p-2 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" title="Confirm">
                      <CheckCircle className="w-5 h-5" />
                    </button>
                  )}
                  {(apt.status === 'pending' || apt.status === 'confirmed') && (
                    <button onClick={() => updateStatus(apt.id, 'completed')} className="p-2 rounded bg-green-50 text-green-600 hover:bg-green-100 transition-colors" title="Mark Completed">
                      <CheckCircle className="w-5 h-5" />
                    </button>
                  )}
                  {apt.status !== 'cancelled' && apt.status !== 'completed' && (
                    <button onClick={() => updateStatus(apt.id, 'cancelled')} className="p-2 rounded bg-yellow-50 text-yellow-600 hover:bg-yellow-100 transition-colors" title="Cancel">
                      <XCircle className="w-5 h-5" />
                    </button>
                  )}
                  <button onClick={() => deleteAppointment(apt.id)} className="p-2 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors ml-auto" title="Delete">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
