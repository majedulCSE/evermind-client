export const metadata = { title: "Terms & Conditions | Evermind" };

export default function TermsPage() {
  const sections = [
    ["Your lessons", "You own the lessons you write. By publishing a lesson as public you allow other members to read it. Private lessons are only visible to you."],
    ["Respect and safety", "Do not post hateful, harassing, misleading or harmful content. Members can report lessons, and admins may remove content that breaks these rules."],
    ["Premium", "Premium is a one-time payment that unlocks premium lessons and unlimited lesson creation for your account. Payments are processed by Stripe."],
    ["Accounts", "Keep your login details safe. We may remove accounts that abuse the platform."],
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Terms &amp; Conditions</h1>
      <p className="mt-3 text-sm text-muted">Short and simple, so everyone knows how Evermind works.</p>
      <div className="mt-10 space-y-8">
        {sections.map(([title, text]) => (
          <section key={title}><h2 className="text-xl font-bold">{title}</h2><p className="mt-2 text-sm leading-7 text-muted">{text}</p></section>
        ))}
      </div>
    </div>
  );
}
