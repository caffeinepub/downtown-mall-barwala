import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { toast } from 'sonner';

interface InquiryFormData {
  name: string;
  contactInfo: string;
  preferredDateTime: string;
  message: string;
}

export function useSubmitInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: InquiryFormData) => {
      if (!actor) {
        throw new Error('Backend connection not available');
      }

      const inquiryId = await actor.submitInquiry(
        data.name,
        data.contactInfo,
        data.preferredDateTime,
        data.message
      );

      return inquiryId;
    },
    onSuccess: () => {
      toast.success('Booking inquiry submitted successfully!');
      // Invalidate inquiries list if we add admin view later
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to submit booking inquiry');
    },
  });
}
