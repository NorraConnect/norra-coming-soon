"use client";

/** Opens the browser's print dialog; hidden on paper itself. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="button button-outline cursor-pointer"
      data-print="hide"
      onClick={() => {
        window.print();
      }}
    >
      {label}
    </button>
  );
}
