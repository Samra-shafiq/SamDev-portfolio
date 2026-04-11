import { Mail, Phone, Github, MapPin } from "lucide-react";
import { CONTACT_CONTENT, ABOUT_CONTENT } from "@/src/constants";

export default function ResumeSidebar() {
  return (
    <div className="w-full md:w-1/3 bg-gray-50 p-10 flex flex-col border-r border-gray-100">
      <div className="mb-12">
        <h2 className="text-4xl font-display font-bold tracking-tighter mb-2">SAMRA</h2>
        <p className="text-sm font-bold text-primary uppercase tracking-widest">Frontend Developer</p>
      </div>

      <div className="space-y-12 flex-grow">
        <section className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Contact Information</h3>
          <div className="space-y-3">
            <button className="w-full text-left group flex flex-col gap-1 p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-200">
              <div className="flex items-center gap-3 text-primary">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Email Address</span>
              </div>
              <span className="text-sm font-medium text-gray-700 break-all pl-7">{CONTACT_CONTENT.email}</span>
            </button>

            <button className="w-full text-left group flex flex-col gap-1 p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-200">
              <div className="flex items-center gap-3 text-primary">
                <Phone className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Phone Number</span>
              </div>
              <span className="text-sm font-medium text-gray-700 pl-7">{CONTACT_CONTENT.phone}</span>
            </button>

            <button className="w-full text-left group flex flex-col gap-1 p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-200">
              <div className="flex items-center gap-3 text-primary">
                <MapPin className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Office Address</span>
              </div>
              <span className="text-sm font-medium text-gray-700 pl-7">{CONTACT_CONTENT.address}</span>
            </button>

            <button className="w-full text-left group flex flex-col gap-1 p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-200">
              <div className="flex items-center gap-3 text-primary">
                <Github className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">GitHub Profile</span>
              </div>
              <span className="text-sm font-medium text-gray-700 pl-7">github.com/Samra-shafiq</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Technical Expertise</h3>
          <div className="flex flex-wrap gap-2">
            {ABOUT_CONTENT.skills.map(skill => (
              <span key={skill} className="px-3 py-1 bg-white border border-gray-200 text-[10px] font-bold rounded-full text-gray-600">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Languages</h3>
          <div className="space-y-3 text-sm font-medium">
            <div className="flex justify-between">
              <span>English</span>
              <span className="text-primary">Professional</span>
            </div>
            <div className="flex justify-between">
              <span>Urdu</span>
              <span className="text-primary">Native</span>
            </div>
          </div>
        </section>
      </div>

      <div className="pt-12 border-t border-gray-200 mt-auto">
        <p className="text-[10px] text-gray-400 font-medium">© 2026 Professional Portfolio</p>
      </div>
    </div>
  );
}
