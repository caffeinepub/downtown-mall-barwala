import { contactDetails } from '../ContactDetails';
import { Phone, Mail, MapPin } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions? We'd love to hear from you. Reach out to us anytime.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Phone */}
            <div className="flex flex-col items-center gap-4 p-6 rounded-xl bg-card border border-border text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                <p className="text-sm text-muted-foreground">
                  {contactDetails.phone}
                </p>
                {contactDetails.isPhonePlaceholder && (
                  <p className="text-xs text-muted-foreground/60 mt-1 italic">
                    (Placeholder - contact info coming soon)
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center gap-4 p-6 rounded-xl bg-card border border-border text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-sm text-muted-foreground break-all">
                  {contactDetails.email}
                </p>
                {contactDetails.isEmailPlaceholder && (
                  <p className="text-xs text-muted-foreground/60 mt-1 italic">
                    (Placeholder - contact info coming soon)
                  </p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col items-center gap-4 p-6 rounded-xl bg-card border border-border text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Address</h3>
                <p className="text-sm text-muted-foreground">
                  {contactDetails.address}
                </p>
                {contactDetails.isAddressPlaceholder && (
                  <p className="text-xs text-muted-foreground/60 mt-1 italic">
                    (Placeholder - exact address coming soon)
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
