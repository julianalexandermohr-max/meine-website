"use client";

import { useState } from "react";

const buchstaben = ["j", "a", "m"];

/** Große Wortmarke: Ein Buchstabe macht sich breit, die anderen rücken zusammen. */
export function Wortmarke() {
  const [breit, setBreit] = useState(2);
  return (
    <div className="marke" aria-hidden="true">
      {buchstaben.map((buchstabe, i) => (
        <span
          key={buchstabe}
          data-breit={breit === i}
          onPointerEnter={() => setBreit(i)}
        >
          {buchstabe}
        </span>
      ))}
    </div>
  );
}
