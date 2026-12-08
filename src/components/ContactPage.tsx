import { Map } from "./Map";
import SetTitle from "./SetTitle";

export function ContactPage() {
  return (
    <div className="min-h-screen bg-charcoal-700">
      <SetTitle title="Contact" />
      {/* Hero Section */}
      <section className="relative bg-charcoal-500 py-20">
        {/* String Lights Effect */}
        <div className="absolute top-0 left-0 h-2 w-full">
          <div className="flex h-full items-center justify-between px-4">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="h-3 w-3 animate-pulse rounded-full bg-ale-light shadow-lg"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: "2.5s",
                }}
              />
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-5xl lg:text-6xl">
              Come Visit <span className="text-ale-300">The Hoppy Dog</span>
            </h1>
            <p className="text-4xl leading-relaxed text-ale-50">Coming Soon!</p>
          </div>
        </div>
      </section>

      <section className="bg-charcoal-700 pb-16 pt-4">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <Map />
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-charcoal-700 pb-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-12 text-center">
              <h2 className="mb-6 text-4xl">Drop Us a Line</h2>
              <p className="text-xl">Questions? We'd love to hear from you!</p>
            </div>

            <form
              className="rounded-lg border border-charcoal-300 bg-charcoal-500 p-8"
              netlify-honeypot="bot-field"
              data-netlify="true"
            >
              <div className="mb-6 grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block">Your Name</label>
                  <input
                    type="text"
                    className="field"
                    placeholder="What should we call you?"
                  />
                </div>
                <div>
                  <label className="mb-2 block">Email</label>
                  <input
                    type="email"
                    className="field"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="mb-2 block">Your Dog's Name (Optional)</label>
                <input
                  type="text"
                  className="field"
                  placeholder="We love hearing about your furry friends!"
                />
              </div>

              <div className="mb-6">
                <label className="mb-2 block">Message</label>
                <textarea
                  rows={6}
                  className="field resize-none"
                  placeholder="Tell us what's on your mind! Have questions? We're all ears."
                ></textarea>
              </div>

              <button className="btn w-full py-4 shadow-lg hover:shadow-xl">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
