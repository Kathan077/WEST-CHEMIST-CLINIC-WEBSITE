'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { API_URL } from '@/config';
import '../patients/dashboard.css';
import Sidebar from '@/components/Sidebar';

export default function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [selected, setSelected] = useState(null);
  const [statusVal, setStatusVal] = useState('received');
  const [notesVal, setNotesVal] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchComplaints = useCallback(async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      window.location.replace('/admin');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/complaints`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setComplaints(json.data || []);
      }
    } catch (err) {
      console.error('Error loading complaints:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const openItem = (item) => {
    setSelected(item);
    setStatusVal(item.status || 'received');
    setNotesVal(item.adminNotes || '');
  };

  const saveUpdate = async (e) => {
    e.preventDefault();
    if (!selected) return;
    const token = localStorage.getItem('adminToken');
    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/api/complaints/${selected._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: statusVal, adminNotes: notesVal }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setComplaints((prev) =>
          prev.map((c) => (c._id === selected._id ? json.data : c))
        );
        setSelected(null);
      }
    } catch (err) {
      console.error('Error updating complaint:', err);
    } finally {
      setSaving(false);
    }
  };

  const filtered = complaints.filter((c) =>
    filterType === 'all' ? true : c.feedbackType === filterType
  );

  return (
    <div className="dash">
      <Sidebar activePage="complaints" />
      <div className="dash_main">
        <header className="dash_hdr">
          <div className="dash_hdr_left">
            <h2>Complaints &amp; Patient Feedback</h2>
            <p>
              Confidential submissions for West Chemist — Northampton Pharmacy. Acknowledge complaints within 3 working days.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1.5px solid var(--border)',
                background: '#ffffff',
                fontWeight: 700,
              }}
            >
              <option value="all">All Submissions ({complaints.length})</option>
              <option value="complaint">Complaints</option>
              <option value="general_feedback">General Feedback</option>
              <option value="compliment">Compliments</option>
            </select>
          </div>
        </header>

        <div style={{ padding: '24px' }}>
          {loading ? (
            <p style={{ color: '#64748b' }}>Loading confidential submissions...</p>
          ) : filtered.length === 0 ? (
            <div style={{ background: '#ffffff', padding: '40px', borderRadius: '16px', textAlign: 'center', color: '#64748b' }}>
              No complaints or feedback submissions recorded yet.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '14px' }}>
              {filtered.map((item) => (
                <div
                  key={item._id}
                  style={{
                    background: '#ffffff',
                    padding: '20px',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <strong style={{ color: '#2d1b69' }}>{item.referenceNumber}</strong>
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, padding: '3px 9px', borderRadius: '999px', background: '#f1f5f9', color: '#334155', textTransform: 'uppercase' }}>
                        {item.feedbackType.replace('_', ' ')}
                      </span>
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, padding: '3px 9px', borderRadius: '999px', background: '#ecfdf5', color: '#047857', textTransform: 'uppercase' }}>
                        {item.status}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        Service: {item.service} • {new Date(item.createdAt).toLocaleDateString('en-GB')}
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                      {item.fullName} {item.telephone ? `• ${item.telephone}` : ''} {item.contactEmail ? `• ${item.contactEmail}` : ''}
                    </div>
                    <p style={{ margin: '6px 0 0 0', color: '#475569', fontSize: '0.92rem', lineHeight: 1.5 }}>
                      {item.details}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openItem(item)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '10px',
                      border: 'none',
                      background: '#2d1b69',
                      color: '#ffffff',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Manage / Update
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px',
          }}
        >
          <form
            onSubmit={saveUpdate}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '520px',
              width: '100%',
              display: 'grid',
              gap: '14px',
            }}
          >
            <h3 style={{ margin: 0, color: '#2d1b69' }}>Update {selected.referenceNumber}</h3>
            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '6px' }}>Status</label>
              <select
                value={statusVal}
                onChange={(e) => setStatusVal(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #cbd5e1' }}
              >
                <option value="received">Received</option>
                <option value="acknowledged">Acknowledged (Within 3 Working Days)</option>
                <option value="investigating">Investigating</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', marginBottom: '6px' }}>Internal Investigation Notes</label>
              <textarea
                rows={4}
                value={notesVal}
                onChange={(e) => setNotesVal(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #cbd5e1' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setSelected(null)}
                style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#ffffff', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                style={{ padding: '10px 18px', borderRadius: '8px', border: 'none', background: '#008473', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
              >
                {saving ? 'Saving...' : 'Save Update'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

