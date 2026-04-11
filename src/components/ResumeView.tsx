import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Download, ArrowLeft } from "lucide-react";
import ResumeSidebar from "./resume/ResumeSidebar";
import ResumeMain from "./resume/ResumeMain";

interface ResumeViewProps {
  onBack: () => void;
}

export default function ResumeView({ onBack }: ResumeViewProps) {
  useEffect(() => {
    if (window.location.hash === "#resume-download") {
      const timer = setTimeout(() => {
        window.print();
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen bg-gray-50/50 pt-24 pb-24"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * { visibility: hidden; }
          .resume-content, .resume-content * { visibility: visible; }
          .resume-content { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
          .no-print { display: none !important; }
        }
      `}} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Actions */}
        <div className="no-print flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="hover:bg-primary/10 text-primary font-bold group"
          >
            <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Button>
          <div className="flex gap-4 w-full sm:w-auto">
            <Button onClick={handlePrint} className="flex-1 sm:flex-none bg-primary text-white hover:bg-primary/90 rounded-full px-8 h-12 font-bold shadow-lg shadow-primary/20">
              <Download className="mr-2 h-5 w-5" /> Download PDF
            </Button>
          </div>
        </div>

        {/* Resume Paper */}
        <div className="resume-content bg-white shadow-[0_0_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
          <div className="flex flex-col md:flex-row min-h-[1100px]">
            <ResumeSidebar />
            <ResumeMain />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
