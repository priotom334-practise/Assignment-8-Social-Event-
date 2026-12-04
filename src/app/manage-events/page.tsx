import ManageEventsList from "@/app/components/ManageEventsList";
import { getServerUrl } from "@/lib/server-url";

export default function ManageEventsPage() {
  return <ManageEventsList serverUrl={getServerUrl()} />;
}
