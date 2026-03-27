import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronDown, FileText, Send, UserCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Admissions() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyClick = () => {
    setIsSubmitting(true);
    // Simulate form opening/submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Portal Opened",
        description: "You have been redirected to the secure admission portal.",
      });
    }, 800);
  };

  const steps = [
    { icon: FileText, title: "Submit Application", desc: "Fill out the online form and pay the application fee." },
    { icon: Send, title: "Document Verification", desc: "Upload transcripts, IDs, and standardized test scores." },
    { icon: UserCheck, title: "Interview / Test", desc: "Shortlisted candidates will be invited for an entrance test or interview." },
    { icon: CheckCircle2, title: "Offer Letter", desc: "Successful candidates receive an admission offer to join GIT." },
  ];

  return (
    <Layout>
      <PageHeader 
        title="Admissions" 
        description="Join a vibrant community of scholars and innovators. Your journey to excellence starts here."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Call to action Top */}
        <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 md:p-12 mb-16 text-center">
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Admissions Open for {new Date().getFullYear()}</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8 text-lg">
            We are looking for passionate, driven students who want to make a difference. Early applications are highly encouraged.
          </p>
          <Button 
            size="lg" 
            className="rounded-full h-14 px-10 text-lg bg-accent hover:bg-accent/90 text-white shadow-lg hover-elevate"
            onClick={handleApplyClick}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Opening Portal..." : "Start Application Now"}
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-8 border-b pb-2">Admission Process</h2>
              <div className="relative border-l-2 border-slate-200 ml-6 space-y-10 pb-4">
                {steps.map((step, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute -left-[21px] bg-white border-2 border-accent text-accent w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm">
                      {i + 1}
                    </div>
                    <Card className="border-slate-200 shadow-sm">
                      <CardContent className="p-6 flex gap-4">
                        <div className="hidden sm:block mt-1">
                          <step.icon className="h-8 w-8 text-primary/40" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                          <p className="text-slate-600">{step.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-6 border-b pb-2">Eligibility Criteria</h2>
              <div className="space-y-6">
                <Card className="border-slate-200">
                  <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg text-primary">B.Tech Programs</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="list-disc pl-5 text-slate-700 space-y-2">
                      <li>Pass in 10+2 Science (Physics, Chemistry, Math) with minimum 60% aggregate.</li>
                      <li>Valid score in National/State level entrance examination.</li>
                      <li>English proficiency.</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card className="border-slate-200">
                  <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg text-primary">M.Tech / MBA Programs</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="list-disc pl-5 text-slate-700 space-y-2">
                      <li>Relevant Bachelor's degree with minimum 55% aggregate or equivalent CGPA.</li>
                      <li>Valid GATE score (for M.Tech) or CAT/MAT score (for MBA).</li>
                      <li>Work experience preferred for MBA candidates.</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="border-none bg-primary text-white shadow-xl">
              <CardHeader>
                <CardTitle className="font-display text-xl text-white">Important Dates</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-5">
                  <li className="border-l-2 border-accent pl-4">
                    <p className="text-xs text-accent font-bold uppercase mb-1">Applications Open</p>
                    <p className="font-semibold text-white">January 15, {new Date().getFullYear()}</p>
                  </li>
                  <li className="border-l-2 border-accent pl-4">
                    <p className="text-xs text-accent font-bold uppercase mb-1">Early Bird Deadline</p>
                    <p className="font-semibold text-white">March 30, {new Date().getFullYear()}</p>
                  </li>
                  <li className="border-l-2 border-slate-600 pl-4 opacity-70">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Entrance Exam</p>
                    <p className="font-semibold text-white">May 15, {new Date().getFullYear()}</p>
                  </li>
                  <li className="border-l-2 border-slate-600 pl-4 opacity-70">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Final Results</p>
                    <p className="font-semibold text-white">June 10, {new Date().getFullYear()}</p>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-primary font-display">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600">Our admission counselors are here to help you navigate the process.</p>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Call us</p>
                  <p className="font-medium text-primary">+91 80 1234 5678</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Email us</p>
                  <p className="font-medium text-primary">admissions@git.edu.in</p>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </Layout>
  );
}
