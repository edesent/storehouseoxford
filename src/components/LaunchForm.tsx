import ContactForm from "@/components/ContactForm";

/** The launch-team sign-up: their contact form, locked to one reason. */
export default function LaunchForm() {
  return (
    <ContactForm
      topics={[]}
      showTopic={false}
      defaultTopic="Join the Launch Team"
      messageLabel="What would you love to put your hands to?"
      messagePlaceholder="Worship, kids, hospitality, set-up, prayer, community care — or “I don’t know yet, but I want to help.”"
      submit="Count me in"
    />
  );
}
