"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Building2 } from "lucide-react";

const jobs = [
  { title: "Senior Frontend Engineer", dept: "Engineering", location: "San Francisco, CA (Hybrid)", type: "Full-time" },
  { title: "Product Designer", dept: "Design", location: "Remote", type: "Full-time" },
  { title: "Marketing Manager", dept: "Marketing", location: "New York, NY", type: "Full-time" },
  { title: "Customer Success Lead", dept: "Support", location: "London, UK", type: "Full-time" },
  { title: "Backend Systems Engineer", dept: "Engineering", location: "Remote", type: "Full-time" },
];

const departments = ["All", "Engineering", "Design", "Marketing", "Support"];

export default function CareersPage() {
  const [activeDept, setActiveDept] = useState("All");
  const [applyingFor, setApplyingFor] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);
  const [email, setEmail] = useState("");

  const filteredJobs = activeDept === "All" ? jobs : jobs.filter(j => j.dept === activeDept);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if(!email) return;
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setApplyingFor(null);
      setEmail("");
    }, 4000);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        {/* Hero Section */}
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-32 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/60 via-slate-900/80 to-slate-950"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" />
              <span>Join the Team</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Build the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Commerce</span>
            </h1>
            <p className="text-purple-100/80 text-lg leading-relaxed max-w-2xl mx-auto font-light">
              We're looking for passionate individuals to help us redefine the premium shopping experience worldwide.
            </p>
          </div>
        </section>

        {/* Job Board Section */}
        <section className="container-xl px-4 max-w-5xl mx-auto relative z-20 -mt-24 mb-16">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-2xl shadow-purple-900/10 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-2">Open Positions</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Find your next career defining role.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setActiveDept(dept)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeDept === dept
                        ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredJobs.length === 0 ? (
                <div className="text-center py-12">
                  <Briefcase className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No openings right now</h3>
                  <p className="text-slate-500 dark:text-slate-400">Check back later for new roles in {activeDept}.</p>
                </div>
              ) : (
                filteredJobs.map((job, i) => (
                  <div key={i} className="group border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-lg transition-all duration-300 bg-slate-50/50 dark:bg-slate-950/50 relative overflow-hidden">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                      <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold mb-3 uppercase tracking-wider">
                          {job.dept}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {job.type}</span>
                        </div>
                      </div>
                      <div>
                        {applyingFor === job.title ? (
                          applied ? (
                            <div className="px-6 py-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 font-medium rounded-xl flex items-center gap-2 animate-in fade-in zoom-in">
                              <CheckCircle2 className="w-5 h-5" /> Application Received
                            </div>
                          ) : (
                            <form onSubmit={handleApply} className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4">
                              <input 
                                type="email" 
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Email address"
                                className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none focus:border-purple-500 text-sm w-48"
                                autoFocus
                              />
                              <button type="submit" className="px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-sm shadow-md">
                                Submit
                              </button>
                            </form>
                          )
                        ) : (
                          <button 
                            onClick={() => setApplyingFor(job.title)}
                            className="px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-200 dark:hover:border-purple-800 text-slate-900 dark:text-white font-medium rounded-xl transition-all flex items-center gap-2 group-hover:shadow-md"
                          >
                            Apply Now <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
