import emailjs from '@emailjs/browser';

export interface ContactPayload {
  name: string;
  email: string;
  service: string;
  message: string;
}

export interface SendEmailResult {
  success: boolean;
  message?: string;
  isDemo?: boolean;
}

/**
 * 100% Free Client-Side Email Delivery using EmailJS (@emailjs/browser)
 * - Sends inquiry notification to Owais (owaisadam500@gmail.com)
 * - Sends automated confirmation email to the client who submitted the form
 */
export async function sendContactEmail(payload: ContactPayload): Promise<SendEmailResult> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;

  // If EmailJS credentials are not configured yet, run in safe preview mode
  if (!serviceId || !templateId || !publicKey || serviceId === 'your_service_id') {
    console.info(
      '[EmailJS Preview Mode] Keys not configured in .env yet. Message details:',
      payload
    );
    // Smooth delay for realistic user interaction
    await new Promise((resolve) => setTimeout(resolve, 850));
    return {
      success: true,
      isDemo: true,
      message: 'Demo mode: Please configure your free EmailJS keys in .env to receive live emails.',
    };
  }

  try {
    // 1. Send primary inquiry notification email to Owais Adam
    await emailjs.send(
      serviceId,
      templateId,
      {
        name: payload.name,
        from_name: payload.name,
        email: payload.email,
        from_email: payload.email,
        reply_to: payload.email,
        service: payload.service,
        message: payload.message,
        to_name: 'Owais Adam',
        to_email: 'owaisadam500@gmail.com',
      },
      publicKey
    );

    // 2. If client auto-reply template is configured, send confirmation to client
    if (autoReplyTemplateId && autoReplyTemplateId !== 'your_autoreply_template_id') {
      try {
        await emailjs.send(
          serviceId,
          autoReplyTemplateId,
          {
            name: payload.name,
            to_name: payload.name,
            email: payload.email,
            to_email: payload.email,
            service: payload.service,
            message: payload.message,
            reply_to: 'owaisadam500@gmail.com',
          },
          publicKey
        );
      } catch (autoErr) {
        console.warn('Auto-reply template send failed or template not configured:', autoErr);
        // We still treat the primary inquiry email to Owais as a success
      }
    }

    return { success: true };
  } catch (error: unknown) {
    console.error('EmailJS send error:', error);
    const errText = error instanceof Error ? error.message : 'Failed to send message';
    return {
      success: false,
      message: errText,
    };
  }
}
