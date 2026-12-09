import { ImageResponse } from 'next/og';

export const alt = 'PrepTracker, a software interview preparation planner';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '72px',
          overflow: 'hidden',
          color: '#f4f8f6',
          background: 'linear-gradient(135deg, #101715 0%, #142d2d 100%)',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '-110px',
            top: '-160px',
            display: 'flex',
            width: '520px',
            height: '520px',
            border: '2px solid rgba(78, 221, 207, 0.18)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '-20px',
            top: '-70px',
            display: 'flex',
            width: '340px',
            height: '340px',
            border: '2px solid rgba(78, 221, 207, 0.12)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            color: '#62e4d2',
            fontSize: '24px',
            fontWeight: 700,
            letterSpacing: '0.12em',
          }}
        >
          <span
            style={{
              display: 'flex',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: '#62e4d2',
            }}
          />
          PREPTRACKER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '72px',
              fontWeight: 700,
              letterSpacing: '-0.045em',
              lineHeight: 1.04,
            }}
          >
            <span>Your interview prep,</span>
            <span style={{ color: '#62e4d2' }}>in focus.</span>
          </div>
          <div
            style={{
              display: 'flex',
              color: '#bfceca',
              fontSize: '25px',
            }}
          >
            Roadmaps · Practice · Spaced review · Progress
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            color: '#9eafaa',
            fontSize: '18px',
          }}
        >
          <span>DSA · System Design · GenAI</span>
          <span>prep-tracker-lake.vercel.app</span>
        </div>
      </div>
    ),
    size,
  );
}
