import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const SUBSCRIPTION_PRICE = 9.99; // $9.99 one-time payment

function CheckoutForm({ email }: { email: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: 'if_required',
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Confirm payment on backend
        await apiRequest('POST', '/api/confirm-payment', {
          email,
          paymentIntentId: paymentIntent.id,
        });

        // Store email in localStorage
        localStorage.setItem('userEmail', email);
        localStorage.setItem('hasAccess', 'true');

        toast({
          title: "Payment Successful!",
          description: "You now have access to all books. Enjoy reading!",
        });

        // Redirect to library
        setLocation('/library');
      }
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing} 
        className="w-full mt-6"
        data-testid="button-submit-payment"
      >
        {isProcessing ? "Processing..." : `Pay $${SUBSCRIPTION_PRICE}`}
      </Button>
    </form>
  );
}

export default function Subscribe() {
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Check if user already has access
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const hasAccess = localStorage.getItem('hasAccess') === 'true';
    
    if (storedEmail && hasAccess) {
      // Verify with backend
      fetch(`/api/check-access/${encodeURIComponent(storedEmail)}`)
        .then(res => res.json())
        .then(data => {
          if (data.hasAccess) {
            setLocation('/library');
          }
        });
    }
  }, [setLocation]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Subscribe to Mailchimp
      await apiRequest('POST', '/api/subscribe', { email });

      // Check if email is whitelisted for free access
      const whitelistResponse = await apiRequest('POST', '/api/check-whitelist', { email });
      const whitelistData = await whitelistResponse.json();

      if (whitelistData.isWhitelisted && whitelistData.hasAccess) {
        // Email is whitelisted - grant free access
        localStorage.setItem('userEmail', email);
        localStorage.setItem('hasAccess', 'true');

        toast({
          title: "Welcome!",
          description: "Free access granted! Redirecting to your library...",
        });

        // Redirect to library after a brief delay
        setTimeout(() => {
          setLocation('/library');
        }, 1500);
        return;
      }

      // Not whitelisted - proceed with payment
      const response = await apiRequest('POST', '/api/create-payment', {
        email,
      });

      const data = await response.json();
      setClientSecret(data.clientSecret);
      setEmailSubmitted(true);

      toast({
        title: "Email Registered",
        description: "You've been added to our mailing list. Complete payment to access the books.",
      });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to process. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSubmitted && clientSecret) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">Complete Your Purchase</CardTitle>
            <CardDescription>
              One-time payment of ${SUBSCRIPTION_PRICE} for lifetime access to all books
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-blue-50 rounded-md">
              <p className="text-sm text-blue-900">
                <strong>Email:</strong> {email}
              </p>
            </div>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm email={email} />
            </Elements>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Kids Interactive Books</CardTitle>
          <CardDescription>
            Get lifetime access to our beautiful collection of interactive children's books
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                data-testid="input-email"
                disabled={isLoading}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Join our mailing list and get instant access
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-md">
              <h3 className="font-semibold text-blue-900 mb-2">What You Get:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✓ Access to all children's books</li>
                <li>✓ Interactive read-aloud features</li>
                <li>✓ Beautiful illustrations</li>
                <li>✓ One-time payment of ${SUBSCRIPTION_PRICE}</li>
                <li>✓ Lifetime access</li>
              </ul>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
              data-testid="button-continue"
            >
              {isLoading ? "Processing..." : "Continue to Payment"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
