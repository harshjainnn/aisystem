'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function EnquiryPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product_interest: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to submit enquiry')
      }

      setSuccess(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        product_interest: '',
        message: ''
      })

      setTimeout(() => {
        setSuccess(false)
      }, 5000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      maxWidth: '640px', 
      margin: '0 auto', 
      padding: '48px 24px',
      minHeight: '100vh'
    }}>
      <div style={{ marginBottom: '32px' }}>
        <a 
          href="/" 
          style={{ 
            color: '#2563eb', 
            textDecoration: 'none', 
            marginBottom: '24px', 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          ← Back to Home
        </a>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: '700', 
          marginBottom: '8px',
          color: '#111827'
        }}>
          Submit Enquiry
        </h1>
        <p style={{ 
          color: '#6b7280', 
          fontSize: '16px' 
        }}>
          Fill out the form below and our AI system will analyze your inquiry.
        </p>
      </div>

      {success && (
        <div style={{ 
          padding: '16px 20px', 
          background: '#d1fae5', 
          color: '#065f46', 
          borderRadius: '8px', 
          marginBottom: '24px',
          border: '1px solid #86efac',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '15px',
          fontWeight: '500'
        }}>
          <span style={{ fontSize: '20px' }}>✓</span>
          <span>Enquiry submitted successfully! Our team will get back to you soon.</span>
        </div>
      )}

      {error && (
        <div style={{ 
          padding: '16px 20px', 
          background: '#fee2e2', 
          color: '#991b1b', 
          borderRadius: '8px', 
          marginBottom: '24px',
          border: '1px solid #fca5a5',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '15px',
          fontWeight: '500'
        }}>
          <span style={{ fontSize: '20px' }}>✕</span>
          <span>Error: {error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '24px',
        background: 'white',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div>
          <label 
            htmlFor="name" 
            style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              fontSize: '14px',
              color: '#374151'
            }}
          >
            Name <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #d1d5db', 
              borderRadius: '8px',
              fontSize: '16px',
              transition: 'all 0.2s',
              backgroundColor: '#ffffff'
            }}
          />
        </div>

        <div>
          <label 
            htmlFor="email" 
            style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              fontSize: '14px',
              color: '#374151'
            }}
          >
            Email <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #d1d5db', 
              borderRadius: '8px',
              fontSize: '16px',
              transition: 'all 0.2s',
              backgroundColor: '#ffffff'
            }}
          />
          <p style={{ 
            marginTop: '6px', 
            fontSize: '13px', 
            color: '#6b7280' 
          }}>
            We'll use this to contact you
          </p>
        </div>

        <div>
          <label 
            htmlFor="phone" 
            style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              fontSize: '14px',
              color: '#374151'
            }}
          >
            Phone <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #d1d5db', 
              borderRadius: '8px',
              fontSize: '16px',
              transition: 'all 0.2s',
              backgroundColor: '#ffffff'
            }}
          />
        </div>

        <div>
          <label 
            htmlFor="product_interest" 
            style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              fontSize: '14px',
              color: '#374151'
            }}
          >
            Product Interest <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            id="product_interest"
            name="product_interest"
            value={formData.product_interest}
            onChange={handleChange}
            required
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #d1d5db', 
              borderRadius: '8px',
              fontSize: '16px',
              transition: 'all 0.2s',
              backgroundColor: '#ffffff',
              cursor: 'pointer'
            }}
          >
            <option value="">Select a product</option>
            <option value="Material A">Material A</option>
            <option value="Material B">Material B</option>
            <option value="Material C">Material C</option>
            <option value="Bulk Order">Bulk Order</option>
            <option value="Custom Solution">Custom Solution</option>
          </select>
        </div>

        <div>
          <label 
            htmlFor="message" 
            style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              fontSize: '14px',
              color: '#374151'
            }}
          >
            Message <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Tell us about your inquiry..."
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              border: '1px solid #d1d5db', 
              borderRadius: '8px',
              fontSize: '16px',
              fontFamily: 'inherit',
              transition: 'all 0.2s',
              backgroundColor: '#ffffff',
              resize: 'vertical'
            }}
          />
          <p style={{ 
            marginTop: '6px', 
            fontSize: '13px', 
            color: '#6b7280' 
          }}>
            Our AI will analyze your message to prioritize your inquiry
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ 
            padding: '14px 32px', 
            background: loading ? '#9ca3af' : '#2563eb', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            boxShadow: loading ? 'none' : '0 1px 3px rgba(0, 0, 0, 0.1)',
            marginTop: '8px'
          }}
        >
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </button>
      </form>
    </div>
  )
}
