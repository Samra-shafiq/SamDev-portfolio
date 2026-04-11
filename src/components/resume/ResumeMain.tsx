export default function ResumeMain() {
  return (
    <div className="flex-grow p-12 flex flex-col">
      <div className="space-y-16 flex-grow">
        <section className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Professional Profile</h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            As a visionary Frontend Developer and UI/UX Designer, I, SamDev, specialize in crafting high-performance, visually stunning, and user-centric digital experiences. 
            With a Bachelor of Science in Information Technology (BSIT), I bridge the gap between complex technical architecture and intuitive design. 
            My approach combines modern frameworks like React and TypeScript with a deep understanding of user psychology to deliver scalable solutions that drive engagement and business value.
          </p>
        </section>

        <section className="space-y-8">
          <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Selected Projects</h3>
          <div className="space-y-12">
            <div className="group">
              <div className="flex justify-between items-baseline mb-3">
                <h4 className="font-bold text-2xl">Netflix Clone</h4>
                <span className="text-sm font-bold text-gray-400">React • Firebase</span>
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                Developed a high-performance streaming platform clone with dynamic movie categories and a custom video player.
              </p>
            </div>
            <div className="group">
              <div className="flex justify-between items-baseline mb-3">
                <h4 className="font-bold text-2xl">Interactive Quiz Engine</h4>
                <span className="text-sm font-bold text-gray-400">TypeScript • React</span>
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                Built a real-time quiz application with instant scoring and progress tracking for educational purposes.
              </p>
            </div>
            <div className="group">
              <div className="flex justify-between items-baseline mb-3">
                <h4 className="font-bold text-2xl">Productivity Suite</h4>
                <span className="text-sm font-bold text-gray-400">React • Context API</span>
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                Created a suite of productivity tools including a Pomodoro timer and a feature-rich task manager.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Education</h3>
          <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
            <div>
              <h4 className="font-bold text-xl">Bachelor of Science in Information Technology</h4>
              <p className="text-gray-500 text-base">University of Information Technology</p>
            </div>
            <span className="text-sm font-bold bg-white border border-gray-200 px-4 py-1.5 rounded-full">2020 — 2024</span>
          </div>
        </section>
      </div>
    </div>
  );
}
