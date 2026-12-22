import { useCallback, useState } from 'react';
import { apiRequest } from '@/api/client';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function useContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const onSubmit = useCallback(async (data: ContactFormData) => {
    setLoading(true);
    setError(null);
    try {
      await apiRequest('/contact', { method: 'POST', auth: false, body: data });
      setSubmitted(true);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { submitted, loading, error, onSubmit };
}
