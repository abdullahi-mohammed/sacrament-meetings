import { ImageResponse } from 'next/og';

export const alt = 'Oak Hills 2nd Ward Sacrament Meeting Planner';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          background: 'linear-gradient(145deg, #1e3a8a 0%, #2563eb 55%, #93c5fd 100%)',
          color: '#ffffff',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            opacity: 0.9,
            marginBottom: 18,
          }}
        >
          Oak Hills 2nd Ward
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Sacrament Meeting Planner
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontSize: 30,
            maxWidth: 860,
            opacity: 0.95,
          }}
        >
          Weekly agendas, hymns, speakers, and announcements
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
