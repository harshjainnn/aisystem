import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'linear-gradient(to bottom, #ffffff, #f9fafb)'
    }}>
      <div style={{ 
        maxWidth: '600px', 
        width: '100%', 
        textAlign: 'center' 
      }}>
        <h1 style={{ 
          fontSize: '48px', 
          fontWeight: '700', 
          marginBottom: '16px',
          color: '#111827',
          letterSpacing: '-0.02em'
        }}>
          AI Lead Capture System
        </h1>
        <p style={{ 
          fontSize: '20px', 
          color: '#6b7280', 
          marginBottom: '48px',
          lineHeight: '1.6'
        }}>
          AI-powered system to capture, qualify, and automate sales inquiries.
        </p>
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link 
            href="/enquiry" 
            style={{ 
              padding: '14px 32px', 
              background: '#2563eb', 
              color: 'white', 
              textDecoration: 'none', 
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '16px',
              display: 'inline-block',
              transition: 'all 0.2s',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}
          >
            Submit Enquiry
          </Link>
          <Link 
            href="/dashboard" 
            style={{ 
              padding: '14px 32px', 
              background: '#ffffff', 
              color: '#374151', 
              textDecoration: 'none', 
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '16px',
              display: 'inline-block',
              border: '2px solid #e5e7eb',
              transition: 'all 0.2s'
            }}
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

