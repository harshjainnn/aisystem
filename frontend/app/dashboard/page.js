'use client'

import { useState, useEffect } from 'react'

export default function DashboardPage() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [automationFeedback, setAutomationFeedback] = useState(null)

  const fetchLeads = async () => {
    setLoading(true)
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/leads`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch leads')
      }

      const data = await response.json()
      setLeads(data.leads || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  const handleApprove = async (leadId) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/leads/${leadId}/approve`, {
        method: 'PATCH'
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.automation_executed) {
          setAutomationFeedback({
            message: `Automation executed: ${data.automation_executed.message}`,
            leadId: leadId
          })
          setTimeout(() => setAutomationFeedback(null), 5000)
        }
        fetchLeads()
      }
    } catch (err) {
      console.error('Error approving lead:', err)
    }
  }

  const handleContacted = async (leadId) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/leads/${leadId}/contacted`, {
        method: 'PATCH'
      })
      
      if (response.ok) {
        fetchLeads()
      }
    } catch (err) {
      console.error('Error updating lead:', err)
    }
  }

  const handleReject = async (leadId) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/leads/${leadId}/reject`, {
        method: 'PATCH'
      })
      
      if (response.ok) {
        fetchLeads()
      }
    } catch (err) {
      console.error('Error rejecting lead:', err)
    }
  }

  const getIntentColor = (intent) => {
    switch (intent) {
      case 'high': return { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' }
      case 'medium': return { bg: '#fed7aa', text: '#92400e', border: '#fdba74' }
      case 'low': return { bg: '#dbeafe', text: '#1e40af', border: '#93c5fd' }
      default: return { bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db' }
    }
  }

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'immediate': return { bg: '#fee2e2', text: '#991b1b' }
      case 'follow_up': return { bg: '#fed7aa', text: '#92400e' }
      case 'nurture': return { bg: '#dbeafe', text: '#1e40af' }
      default: return { bg: '#f3f4f6', text: '#6b7280' }
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending_approval': return { bg: '#fef3c7', text: '#92400e', border: '#fcd34d' }
      case 'approved': return { bg: '#d1fae5', text: '#065f46', border: '#86efac' }
      case 'contacted': return { bg: '#dbeafe', text: '#1e40af', border: '#93c5fd' }
      case 'rejected': return { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' }
      case 'nurturing': return { bg: '#f3e8ff', text: '#6b21a8', border: '#c084fc' }
      default: return { bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db' }
    }
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid #e5e7eb',
          borderTopColor: '#2563eb',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>Loading leads...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ 
        padding: '48px 24px', 
        textAlign: 'center',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <div style={{
          padding: '16px 20px',
          background: '#fee2e2',
          color: '#991b1b',
          borderRadius: '8px',
          border: '1px solid #fca5a5'
        }}>
          <p style={{ fontWeight: '600', marginBottom: '8px' }}>Error loading leads</p>
          <p style={{ fontSize: '14px' }}>{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      padding: '32px 20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '32px',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            marginBottom: '4px',
            color: '#111827'
          }}>
            Lead Dashboard
          </h1>
          <p style={{ 
            color: '#6b7280', 
            fontSize: '16px' 
          }}>
            Manage and track all customer inquiries
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <a 
            href="/" 
            style={{ 
              padding: '10px 20px',
              color: '#374151', 
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            ← Home
          </a>
          <button 
            onClick={fetchLeads}
            style={{ 
              padding: '10px 20px', 
              background: '#ffffff', 
              color: '#374151', 
              border: '1px solid #d1d5db', 
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500',
              fontSize: '14px',
              transition: 'all 0.2s'
            }}
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Automation Feedback */}
      {automationFeedback && (
        <div style={{ 
          padding: '16px 20px', 
          background: '#d1fae5', 
          border: '1px solid #86efac',
          borderRadius: '8px', 
          marginBottom: '24px',
          color: '#065f46',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontWeight: '500'
        }}>
          <span style={{ fontSize: '20px' }}>✓</span>
          <span>{automationFeedback.message}</span>
        </div>
      )}

      {/* Empty State */}
      {leads.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '64px 24px', 
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
          <h2 style={{ 
            fontSize: '20px', 
            fontWeight: '600', 
            marginBottom: '8px',
            color: '#111827'
          }}>
            No leads yet
          </h2>
          <p style={{ 
            color: '#6b7280', 
            marginBottom: '24px',
            fontSize: '16px'
          }}>
            Submit an enquiry to get started
          </p>
          <a 
            href="/enquiry" 
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: '#2563eb',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
          >
            Submit Enquiry
          </a>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '24px' }}>
          {leads.map((lead) => {
            const intentColor = getIntentColor(lead.intent)
            const statusColor = getStatusColor(lead.status)
            const urgencyColor = getUrgencyColor(lead.urgency)
            
            return (
              <div 
                key={lead.id} 
                style={{ 
                  padding: '24px', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '12px',
                  background: 'white',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                }}
              >
                {/* Lead Header */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '24px',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}>
                  <div style={{ flex: '1', minWidth: '200px' }}>
                    <h2 style={{ 
                      margin: '0 0 12px 0',
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#111827'
                    }}>
                      {lead.name}
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <p style={{ 
                        margin: 0, 
                        color: '#6b7280',
                        fontSize: '15px'
                      }}>
                        {lead.email}
                      </p>
                      <p style={{ 
                        margin: 0, 
                        color: '#6b7280',
                        fontSize: '15px'
                      }}>
                        {lead.phone}
                      </p>
                    </div>
                  </div>
                  
                  {/* Badges */}
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '8px',
                    alignItems: 'flex-end'
                  }}>
                    <div style={{ 
                      display: 'inline-flex',
                      padding: '6px 14px', 
                      borderRadius: '16px', 
                      background: intentColor.bg,
                      color: intentColor.text,
                      border: `1px solid ${intentColor.border}`,
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {lead.intent} Intent
                    </div>
                    <div style={{ 
                      display: 'inline-flex',
                      padding: '6px 14px', 
                      borderRadius: '16px', 
                      background: urgencyColor.bg,
                      color: urgencyColor.text,
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {lead.urgency.replace('_', ' ')}
                    </div>
                    <div style={{ 
                      display: 'inline-flex',
                      padding: '6px 14px', 
                      borderRadius: '16px', 
                      background: statusColor.bg,
                      color: statusColor.text,
                      border: `1px solid ${statusColor.border}`,
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {lead.status.replace('_', ' ')}
                    </div>
                  </div>
                </div>

                {/* Lead Details */}
                <div style={{ 
                  marginBottom: '24px',
                  paddingBottom: '24px',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '16px',
                    marginBottom: '20px'
                  }}>
                    <div>
                      <p style={{ 
                        margin: '0 0 4px 0',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#6b7280',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Product
                      </p>
                      <p style={{ margin: 0, fontSize: '15px', color: '#111827', fontWeight: '500' }}>
                        {lead.product_interest}
                      </p>
                    </div>
                    <div>
                      <p style={{ 
                        margin: '0 0 4px 0',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#6b7280',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Score
                      </p>
                      <p style={{ margin: 0, fontSize: '15px', color: '#111827', fontWeight: '500' }}>
                        {lead.score}/100
                      </p>
                    </div>
                    <div>
                      <p style={{ 
                        margin: '0 0 4px 0',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#6b7280',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Category
                      </p>
                      <p style={{ margin: 0, fontSize: '15px', color: '#111827', fontWeight: '500' }}>
                        {lead.category.replace('_', ' ')}
                      </p>
                    </div>
                    <div>
                      <p style={{ 
                        margin: '0 0 4px 0',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#6b7280',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Action
                      </p>
                      <p style={{ margin: 0, fontSize: '15px', color: '#111827', fontWeight: '500' }}>
                        {lead.recommended_action.replace('_', ' ')}
                      </p>
                    </div>
                  </div>

                  {/* AI Reasoning */}
                  {lead.ai_reasoning && (
                    <div style={{ 
                      marginTop: '20px',
                      padding: '16px', 
                      background: '#eff6ff', 
                      borderLeft: '4px solid #3b82f6',
                      borderRadius: '6px'
                    }}>
                      <p style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#1e40af',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        AI Reasoning
                      </p>
                      <p style={{ 
                        margin: 0, 
                        fontSize: '15px', 
                        color: '#1e3a8a',
                        lineHeight: '1.6'
                      }}>
                        {lead.ai_reasoning}
                      </p>
                    </div>
                  )}

                  {/* Automation Log */}
                  {lead.automation_log && lead.automation_log.length > 0 && (
                    <div style={{ 
                      marginTop: '16px',
                      padding: '16px', 
                      background: '#f0fdf4', 
                      borderLeft: '4px solid #22c55e',
                      borderRadius: '6px'
                    }}>
                      <p style={{ 
                        margin: '0 0 12px 0', 
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#166534',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Automation Log
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {lead.automation_log.map((log, idx) => (
                          <div key={idx} style={{ 
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px'
                          }}>
                            <span style={{ color: '#22c55e', fontSize: '18px', marginTop: '2px' }}>✓</span>
                            <div style={{ flex: 1 }}>
                              <p style={{ 
                                margin: 0, 
                                fontSize: '14px', 
                                color: '#166534',
                                fontWeight: '500'
                              }}>
                                {log.message}
                              </p>
                              <p style={{ 
                                margin: '4px 0 0 0',
                                fontSize: '12px', 
                                color: '#6b7280' 
                              }}>
                                {formatTimestamp(log.executed_at)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Activity Timeline */}
                  {lead.activity_timeline && lead.activity_timeline.length > 0 && (
                    <div style={{ 
                      marginTop: '16px',
                      padding: '16px', 
                      background: '#fffbeb', 
                      borderLeft: '4px solid #f59e0b',
                      borderRadius: '6px'
                    }}>
                      <p style={{ 
                        margin: '0 0 12px 0', 
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#92400e',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Recent Activity
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {lead.activity_timeline.slice(-3).reverse().map((activity, idx) => (
                          <div key={idx} style={{ 
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px'
                          }}>
                            <span style={{ color: '#f59e0b', fontSize: '12px', marginTop: '4px' }}>•</span>
                            <div style={{ flex: 1 }}>
                              <p style={{ 
                                margin: 0, 
                                fontSize: '14px', 
                                color: '#92400e',
                                fontWeight: '500'
                              }}>
                                {activity.event}: <span style={{ fontWeight: '400' }}>{activity.details}</span>
                              </p>
                              {activity.timestamp && (
                                <p style={{ 
                                  margin: '4px 0 0 0',
                                  fontSize: '12px', 
                                  color: '#9ca3af' 
                                }}>
                                  {formatTimestamp(activity.timestamp)}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Message */}
                  <div style={{ marginTop: '20px' }}>
                    <p style={{ 
                      margin: '0 0 8px 0',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#6b7280',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Message
                    </p>
                    <p style={{ 
                      margin: 0, 
                      fontSize: '15px', 
                      color: '#374151',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word'
                    }}>
                      {lead.message}
                    </p>
                  </div>

                  {/* Submitted Date */}
                  <p style={{ 
                    marginTop: '16px',
                    fontSize: '13px', 
                    color: '#9ca3af',
                    fontWeight: '500'
                  }}>
                    Submitted: {formatTimestamp(lead.created_at)}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ 
                  display: 'flex', 
                  gap: '12px', 
                  flexWrap: 'wrap',
                  paddingTop: '16px',
                  borderTop: '1px solid #e5e7eb'
                }}>
                  {lead.status === 'pending_approval' && (
                    <>
                      <button
                        onClick={() => handleApprove(lead.id)}
                        style={{
                          padding: '10px 20px',
                          background: '#22c55e',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'all 0.2s'
                        }}
                      >
                        ✓ Approve Action
                      </button>
                      <button
                        onClick={() => handleReject(lead.id)}
                        style={{
                          padding: '10px 20px',
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'all 0.2s'
                        }}
                      >
                        ✗ Reject
                      </button>
                    </>
                  )}
                  {lead.status === 'nurturing' && (
                    <div style={{
                      padding: '10px 20px',
                      background: '#f3f4f6',
                      color: '#6b7280',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      🕐 In Nurture Queue — No immediate action required
                    </div>
                  )}
                  <button
                    onClick={() => handleContacted(lead.id)}
                    disabled={lead.status === 'nurturing'}
                    style={{
                      padding: '10px 20px',
                      background: lead.status === 'nurturing' ? '#f3f4f6' : '#2563eb',
                      color: lead.status === 'nurturing' ? '#9ca3af' : 'white',
                      border: lead.status === 'nurturing' ? '1px solid #d1d5db' : 'none',
                      borderRadius: '8px',
                      cursor: lead.status === 'nurturing' ? 'not-allowed' : 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.2s'
                    }}
                  >
                    ✓ Mark as Contacted
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

