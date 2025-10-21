import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface AccessControlProps {
  children: React.ReactNode;
}

export function AccessControl({ children }: AccessControlProps) {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [isChecking, setIsChecking] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const checkAccess = async () => {
      // Wait for auth to load
      if (authLoading) {
        return;
      }

      // If not authenticated, redirect to landing
      if (!user) {
        setLocation('/');
        return;
      }

      // Check if authenticated user has access
      try {
        const response = await fetch('/api/check-access');
        
        if (!response.ok) {
          throw new Error('Access check failed');
        }
        
        const data = await response.json();

        if (!data.hasAccess) {
          // Authenticated but no access - redirect to subscribe
          setLocation('/subscribe');
        } else {
          // Has access - show protected content
          setHasAccess(true);
          setIsChecking(false);
        }
      } catch (error) {
        console.error('Access check failed:', error);
        // Deny access on error - redirect to subscribe
        setLocation('/subscribe');
      }
    };

    checkAccess();
  }, [user, authLoading, setLocation]);

  if (authLoading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!hasAccess) {
    return null; // Will redirect
  }

  return <>{children}</>;
}
