export default function Contact() {
  return (
    <section className="py-stack-xl px-gutter max-w-container-max mx-auto text-center relative" id="contact">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none z-[-1]"></div>
      <div className="animate-on-scroll max-w-2xl mx-auto">
        <p className="font-mono text-primary text-sm uppercase tracking-widest mb-4">04. What's Next?</p>
        <h2 className="font-display-xl text-headline-lg-mobile md:text-display-xl font-bold mb-6">Get In Touch</h2>
        <p className="font-body-base text-body-base text-on-surface-variant mb-12">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <div className="glass-panel p-8 md:p-12 rounded-2xl text-left shadow-xl relative overflow-hidden mb-12">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
          <form action="https://formsubmit.co/ahmedmegahed580@gmail.com" method="POST" className="space-y-6">
            <input type="hidden" name="_subject" value="New message from your Portfolio!" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Name</label>
                <input name="name" required className="w-full bg-surface-container-lowest border-b border-white/10 border-t-0 border-x-0 focus:border-primary focus:ring-0 text-on-surface px-0 py-3 transition-colors rounded-none placeholder-white/20" placeholder="John Doe" type="text" />
              </div>
              <div>
                <label className="block font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Email</label>
                <input name="email" required className="w-full bg-surface-container-lowest border-b border-white/10 border-t-0 border-x-0 focus:border-primary focus:ring-0 text-on-surface px-0 py-3 transition-colors rounded-none placeholder-white/20" placeholder="john@example.com" type="email" />
              </div>
            </div>
            <div>
              <label className="block font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-2">Message</label>
              <textarea name="message" required className="w-full bg-surface-container-lowest border-b border-white/10 border-t-0 border-x-0 focus:border-primary focus:ring-0 text-on-surface px-0 py-3 transition-colors rounded-none placeholder-white/20 resize-none" placeholder="Hello..." rows={4}></textarea>
            </div>
            <div className="text-center pt-4">
              <button className="bg-white text-black px-10 py-4 rounded-full font-label-sm text-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(173,198,255,0.3)] w-full md:w-auto" type="submit">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
