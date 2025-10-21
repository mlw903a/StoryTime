import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, LogOut } from 'lucide-react';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const SUBSCRIPTION_PRICE = 9.99; // $9.99 one-time payment

function CheckoutForm() {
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
        // Confirm payment on backend (auth is automatic via session)
        await apiRequest('POST', '/api/confirm-payment', {
          paymentIntentId: paymentIntent.id,
        });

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
  const { user, isLoading: authLoading } = useAuth();
  const [clientSecret, setClientSecret] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  // Check if user already has access and handle subscription flow
  useEffect(() => {
    if (!user) return;

    const initializeSubscription = async () => {
      setIsLoading(true);

      try {
        // Check if user already has access
        const accessResponse = await fetch('/api/check-access');
        const accessData = await accessResponse.json();

        if (accessData.hasAccess) {
          setLocation('/library');
          return;
        }

        // Subscribe to Mailchimp (automatic with user email)
        await apiRequest('POST', '/api/subscribe', {});

        // Check if email is whitelisted for free access
        const whitelistResponse = await apiRequest('POST', '/api/check-whitelist', {});
        const whitelistData = await whitelistResponse.json();

        if (whitelistData.isWhitelisted && whitelistData.hasAccess) {
          // Email is whitelisted - grant free access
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
        const response = await apiRequest('POST', '/api/create-payment', {});
        const data = await response.json();
        setClientSecret(data.clientSecret);
        setShowPayment(true);

        toast({
          title: "Welcome!",
          description: "You've been added to our mailing list. Complete payment to access the books.",
        });
      } catch (err: any) {
        console.error('Subscription initialization error:', err);
        toast({
          title: "Error",
          description: err.message || "Failed to initialize subscription. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    initializeSubscription();
  }, [user, setLocation, toast]);

  // Show loading while authenticating
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to landing if not authenticated
  if (!user) {
    setLocation('/');
    return null;
  }

  // Show payment form
  if (showPayment && clientSecret) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">Complete Your Purchase</CardTitle>
                <CardDescription>
                  One-time payment of ${SUBSCRIPTION_PRICE} for lifetime access to all books
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-blue-50 rounded-md">
              <p className="text-sm text-blue-900">
                <strong>Account:</strong> {user.email || 'Logged in'}
              </p>
            </div>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm />
            </Elements>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show loading while initializing subscription
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">Kids Interactive Books</CardTitle>
              <CardDescription>
                Get lifetime access to our beautiful collection of interactive children's books
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-4 rounded-md mb-4">
            <h3 className="font-semibold text-blue-900 mb-2">What You Get:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ Access to all children's books</li>
              <li>✓ Interactive read-aloud features</li>
              <li>✓ Beautiful illustrations</li>
              <li>✓ One-time payment of ${SUBSCRIPTION_PRICE}</li>
              <li>✓ Lifetime access</li>
            </ul>
          </div>

          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
