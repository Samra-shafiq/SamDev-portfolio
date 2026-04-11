import { motion } from "motion/react";
import { CONTACT_CONTENT } from "@/src/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Twitter, Mail, Send, MapPin, ExternalLink, Phone } from "lucide-react";

const iconMap = {
  Github: Github,
  Linkedin: Linkedin,
  Twitter: Twitter,
  ExternalLink: ExternalLink,
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tighter mb-6">
              Let's Connect
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md">
              Have a project in mind or just want to say hi? Feel free to reach out through the form or my social channels.
            </p>
            
            <div className="space-y-6">
              <a href={`mailto:${CONTACT_CONTENT.email}`} className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors group">
                <div className="p-3 rounded-full bg-secondary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <span className="text-lg font-medium">{CONTACT_CONTENT.email}</span>
              </a>

              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="p-3 rounded-full bg-secondary">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="text-lg font-medium">{CONTACT_CONTENT.phone}</span>
              </div>

              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="p-3 rounded-full bg-secondary">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-lg font-medium">{CONTACT_CONTENT.address}</span>
              </div>
              
              <div className="flex gap-4">
                {CONTACT_CONTENT.socials.map((social) => {
                  const Icon = iconMap[social.icon as keyof typeof iconMap] || ExternalLink;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={social.name}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-2xl bg-secondary/20 border border-border"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="John Doe" className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Project Inquiry" className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Tell me about your project..." className="min-h-[150px] bg-background/50" />
              </div>
              <Button className="w-full h-12 text-base font-medium group">
                Send Message
                <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
