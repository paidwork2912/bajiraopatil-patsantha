import { useEffect, useState } from "react";

export default function BrandIntro() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const outro = window.setTimeout(() => setLeaving(true), 3450);
    const dismiss = window.setTimeout(() => setVisible(false), 4000);
    return () => {
      window.clearTimeout(outro);
      window.clearTimeout(dismiss);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-label="तुमचा विश्वास, आमचे कर्तव्य"
    >
      <div className="brand-intro-content">
        <div className="brand-intro-mark">
          <span className="brand-intro-ring" />
          <img src="/logo.png" alt="" />
        </div>
        <p className="brand-intro-title" lang="mr">
          तुमचा विश्वास, आमचे कर्तव्य
        </p>
        <span className="brand-intro-rule" />
      </div>
    </div>
  );
}
