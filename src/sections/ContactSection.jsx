import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import { SectionHeader } from '../components/SectionHeader';
import { ContactForm } from '../components/ContactForm';
import { SocialLinksWithLabels } from '../components/SocialLinks';
import { personalInfo } from '../data/personal';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, '')}`
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personalInfo.location,
    href: '#'
  }
];

export function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <SectionHeader
        subtitle="Get In Touch"
        title="Let's Work Together"
        description="Have a project in mind or want to discuss opportunities? I'd love to hear from you. Reach out and let's create something amazing."
      />

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
              Contact Information
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
              Feel free to reach out through any of these channels. I'm always open to 
              discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          <div className="space-y-4">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] card-hover group"
                >
                  <div className="p-3 rounded-xl bg-[var(--accent)]/10 group-hover:bg-[var(--accent)]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[var(--accent)]" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-muted)]">{info.label}</p>
                    <p className="font-medium text-[var(--text-primary)]">{info.value}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="text-center">
            <h4 className="text-lg font-bold text-[var(--text-primary)] mb-4">
              Follow Me
            </h4>
            <SocialLinksWithLabels />
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3"
        >
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 sm:p-8 text-center">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6">
              Send a Message
            </h3>
            <ContactForm />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
