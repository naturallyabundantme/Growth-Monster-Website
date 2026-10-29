export const TechStack = () => {
  return (
    <section
      id="tech-stack"
      className="py-16 border-y border-border/40 bg-secondary/10 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <h3 className="text-center text-sm font-semibold tracking-widest text-primary uppercase mb-10">
          Enabled by Leading Technology
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <a
            href="https://go.mygrowth.monster/ghl"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <img
              src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/6a065311cf7891b0fac1ce7a.png"
              alt="HighLevel CRM"
              className="h-8 object-contain mix-blend-screen dark:mix-blend-normal dark:invert"
            />
          </a>
          <img
            src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/6818322d9e2a6e1d4532a0cd.png"
            alt="Meta Platforms"
            className="h-8 object-contain"
          />
          <a
            href="https://go.mygrowth.monster/taskade"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182f54f7085587dd344789.png"
              alt="Taskade"
              className="h-8 object-contain dark:invert"
            />
          </a>
          <a
            href="https://go.mygrowth.monster/googleworkspace"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/6818322df70855b857344a5e.webp"
              alt="Google"
              className="h-8 object-contain"
            />
          </a>
          <img
            src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182f34572c824e6604d1f4.png"
            alt="OpenAI"
            className="h-8 object-contain dark:invert"
          />
          <img
            src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182e93efb1e5617ba9a235.png"
            alt="Twilio"
            className="h-8 object-contain"
          />
          <img
            src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182e93f7085515ed3446c8.png"
            alt="Mailgun"
            className="h-8 object-contain"
          />
        </div>
      </div>
    </section>
  );
};
