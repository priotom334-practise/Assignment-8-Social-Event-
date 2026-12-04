import CreateEventForm from "./CreateEventForm";
import { getServerUrl } from "@/lib/server-url";

export default function CreateEventPage() {
  return <CreateEventForm serverUrl={getServerUrl()} />;
}
