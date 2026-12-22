export default function Logo({ compact = false, href = '#top' }) {
  return (
    <a className={`logo ${compact ? 'logo-compact' : ''}`} href={href} aria-label="Потолок про">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M10 24.5 32 12l22 12.5v4.2L32 16.4 10 28.7v-4.2Z" fill="#C4A574" />
          <path d="M12.5 29.2 32 18.4l19.5 10.8v11.4L32 50.8 12.5 40.6V29.2Z" fill="#F7F1E6" stroke="#C4A574" strokeWidth="1.6" />
          <path d="M12.5 29.2 32 40.2l19.5-11" stroke="#C4A574" strokeWidth="1.4" />
          <circle cx="32" cy="30.4" r="3.1" fill="#C4A574" />
          <path d="M18 54.5 32 47.8 46 54.5" stroke="#C4A574" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="logo-text">
        <strong>Потолок про</strong>
        {!compact && <small>потолки по Башкортостану</small>}
      </span>
    </a>
  );
}
