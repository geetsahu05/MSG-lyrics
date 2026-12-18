import Backlit from "@/components/Backlit";
import "./app.css";

// The software lives here. The landing page at / is the public front door.
export const metadata = { title: "backlit · your screen glows with the song" };

export default function AppPage() {
  return <Backlit />;
}
