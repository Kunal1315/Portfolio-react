import React, { useState } from "react";
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <span className="heading-line" />
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}