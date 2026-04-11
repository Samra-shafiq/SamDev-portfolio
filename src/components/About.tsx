import { motion } from "motion/react";
import { ABOUT_CONTENT } from "@/src/constants";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-block p-1 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 mb-8"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tighter px-8 py-4 bg-background rounded-[calc(1.5rem-4px)]">
              {ABOUT_CONTENT.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto"
          >
            {ABOUT_CONTENT.description}
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            {ABOUT_CONTENT.skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="px-6 py-3 rounded-2xl bg-secondary/50 border border-border text-sm font-medium hover:border-primary/50 hover:bg-primary/5 transition-all cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
