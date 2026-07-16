import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";

// Pagina volutamente non linkata da nessuna parte e nascosta ai motori di
// ricerca. Solo in italiano: è l'area personale di Filippo.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return (
    <div className="page">
      <div className="container">
        <AdminPanel />
      </div>
    </div>
  );
}
