import Banner from "./components/Banner";
import HomeCta from "./components/HomeCta";
import HomeSections from "./components/HomeSections";
import UpcomingEventsList from "./components/UpcomingEventsList";
import { getServerUrl } from "@/lib/server-url";

export default function Home() {
  return (
    <main>
      <Banner />
      <UpcomingEventsList
        serverUrl={getServerUrl()}
        limit={6}
        heading="Latest opportunities"
      />
      <HomeSections />
      <HomeCta />
    </main>
  );
}
