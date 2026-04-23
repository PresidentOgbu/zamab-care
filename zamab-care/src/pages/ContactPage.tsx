import { useEffect } from "react";
import Contact from "../components/Contact";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact & Referrals | Zamab Care";
  }, []);

  return (
    <div className="pt-8">
      <Contact />
    </div>
  );
}
