import { Link } from "wouter";

export function PreFooterCTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-[800px] mx-auto text-center relative z-10 border border-primary/20 bg-background/50 backdrop-blur-xl p-12 md:p-20 rounded-3xl shadow-2xl">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
          Ready to unify your IT operations?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Join thousands of IT professionals who have simplified their workflow, secured their endpoints, and scaled their operations with Alpha Zone.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            href="/" 
            className="bg-primary text-primary-foreground px-10 py-5 rounded-md font-bold text-lg hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-[0_0_30px_rgba(57,211,83,0.3)]"
          >
            Start Free Trial
          </Link>
          <Link 
            href="/" 
            className="bg-transparent border-2 border-border text-white px-10 py-5 rounded-md font-bold text-lg hover:border-gray-400 hover:bg-white/5 transition-all"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}
