import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { certifications } from '../data/certifications';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="atmosphere-charcoal cinematic-seam relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 // Verified Credentials"
          domainTag="MONGODB · IBM · INTERNSHIPS"
          title="Certifications & Credentials"
          description="Technical certifications and verified internship credential records."
          accent="gold"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <SpotlightCard accent="gold" className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                        cert.category === 'technical'
                          ? 'border-[#8eb8c4]/40 bg-[#8eb8c4]/10 text-[#8eb8c4]'
                          : 'border-[#d4b48a]/40 bg-[#d4b48a]/10 text-[#d4b48a]'
                      }`}
                    >
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      <span>{cert.statusLabel}</span>
                    </span>

                    {cert.platform && (
                      <span className="font-mono text-xs text-slate-400">{cert.platform}</span>
                    )}
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#d4b48a]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-lg font-medium uppercase tracking-wide text-[#f2f0ea]">
                        {cert.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">{cert.organization}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  {cert.credentialId ? (
                    <span className="font-mono text-xs text-slate-400">
                      Credential ID:{' '}
                      <span className="text-[#f2f0ea]">{cert.credentialId}</span>
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-slate-400">
                      Coursera Verification Available
                    </span>
                  )}

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d4b48a]/40 bg-[#d4b48a]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4efe6] transition-colors hover:bg-[#d4b48a]/25"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                      ID Recorded
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
