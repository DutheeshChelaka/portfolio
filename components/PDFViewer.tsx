// components/PDFViewer.tsx
"use client";

import Image from 'next/image';

interface PDFViewerProps {
  pdfUrl: string;
  thumbnail?: string;
  title: string;
}

export default function PDFViewer({ pdfUrl, thumbnail, title }: PDFViewerProps) {
  if (!thumbnail) {
    return (
      <div style={{
        height: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f1f5f9',
        borderRadius: '8px',
        color: '#64748b',
      }}>
        No preview available
      </div>
    );
  }

  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '10px',
        overflow: 'hidden',
        background: '#ffffff',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        cursor: 'pointer',
      }}
      onClick={() => window.open(pdfUrl, '_blank', 'noopener,noreferrer')}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'scale(1.02)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,112,243,0.15)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
      }}
      title="Click to view full certificate"
    >
      <Image
        src={thumbnail}
        alt={`${title} certificate preview`}
        width={360}
        height={480}
        style={{
          width: '100%',
          height: 'auto',
          objectFit: 'contain',
          display: 'block',
        }}
        priority={false}
      />
    </div>
  );
}