import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="page-shell empty-state">
      <p>404</p>
      <h2>This scent has wandered away.</h2>
      <Button asChild className="h-11 rounded-full"><Link href="/">Return Home</Link></Button>
    </main>
  );
}
