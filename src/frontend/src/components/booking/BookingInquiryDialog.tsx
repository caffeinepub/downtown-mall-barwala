import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { useSubmitInquiry } from '@/hooks/useSubmitInquiry';

interface BookingInquiryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingInquiryDialog({ open, onOpenChange }: BookingInquiryDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    contactInfo: '',
    preferredDateTime: '',
    message: '',
  });

  const { mutate: submitInquiry, isPending, isSuccess, isError, error, reset } = useSubmitInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry(formData, {
      onSuccess: () => {
        // Reset form after successful submission
        setTimeout(() => {
          setFormData({
            name: '',
            contactInfo: '',
            preferredDateTime: '',
            message: '',
          });
        }, 2000);
      },
    });
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen && !isPending) {
      // Reset state when closing
      reset();
      setFormData({
        name: '',
        contactInfo: '',
        preferredDateTime: '',
        message: '',
      });
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Book Your Visit</DialogTitle>
          <DialogDescription>
            Fill out the form below and we'll get back to you shortly to confirm your visit.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <Alert className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              Thank you! Your booking inquiry has been submitted successfully. We'll contact you soon to confirm your visit.
            </AlertDescription>
          </Alert>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {isError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {error?.message || 'Failed to submit inquiry. Please try again.'}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactInfo">Contact (Phone or Email) *</Label>
              <Input
                id="contactInfo"
                placeholder="Phone number or email address"
                value={formData.contactInfo}
                onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                required
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredDateTime">Preferred Date & Time *</Label>
              <Input
                id="preferredDateTime"
                type="datetime-local"
                value={formData.preferredDateTime}
                onChange={(e) => setFormData({ ...formData, preferredDateTime: e.target.value })}
                required
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                placeholder="Any special requests or questions?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                disabled={isPending}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Booking Inquiry'
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
