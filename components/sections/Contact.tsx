import ContactForm from "../ui/ContactForm";
import CopyEmailField from "../ui/CopyEmailField";

const Contact = () => {
  const copyText = "tyler.varzeas@gmail.com";

  return (
    <section className="section page-gutters" id="contact">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <span className="section-subheader">Contact</span>
            <h2 className="section-header">Let&apos;s get in touch</h2>
            <p className="text-lg text-secondary-text">
              Tell me about the product, the team and the problem you are solving. I reply within a
              working day.
            </p>
            <div className="mt-6 flex flex-col gap-6 sm:flex-row">
              <p className="rounded-xl border border-border bg-card-surface/70 px-4 py-2 font-mono text-lg">
                {copyText}
              </p>
              <CopyEmailField text={copyText} label="Copy email" />
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
