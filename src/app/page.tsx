import { Cards } from "@/components/cards/cards";
import { ListView } from "@/sections/listView/listVIew";

export default function Home() {
  return (
    <div className="w-full min-h-screen">
      <ListView />
      <Cards />
    </div>
  );
}
