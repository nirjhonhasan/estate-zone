import { requireAdmin } from "@/lib/session";
import { getAllMessages, getSubscribers } from "@/lib/admin";
import PageHeader from "../../PageHeader";
import MessageList from "./MessageList";
import SubscriberList from "./SubscriberList";

// Admin only: contact form messages + newsletter emails
export default async function MessagesContent() {
  await requireAdmin();
  const [messages, subscribers] = await Promise.all([getAllMessages(), getSubscribers()]);

  return (
    <>
      <PageHeader
        eyebrow="Admin panel"
        title="Messages"
        subtitle="What people sent from the contact page, and newsletter sign-ups."
      />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <MessageList messages={messages} />
        <SubscriberList subscribers={subscribers} />
      </div>
    </>
  );
}
