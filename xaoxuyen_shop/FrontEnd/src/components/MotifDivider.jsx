import React from 'react';

export default function MotifDivider({ icon = "stars" }) {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <div className="motif-divider">
        <span className="material-symbols-outlined text-4xl">{icon}</span>
      </div>
    </div>
  );
}
