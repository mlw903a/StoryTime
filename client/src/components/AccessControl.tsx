import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

interface AccessControlProps {
  children: React.ReactNode;
}

export function AccessControl({ children }: AccessControlProps) {
  const [, setLocation] = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAccess = async () => {
      const storedEmail = localStorage.getItem('userEmail');
      const hasLocalAccess = localStorage.getItem('hasAccess') === 'true';

      if (!storedEmail || !hasLocalAccess) {
        setLocation('/');
        return;
      }

      // Verify with backend - DENY by default on error
      try {
        const response = await fetch(`/api/check-access/${encodeURIComponent(storedEmail)}`);
        
        if (!response.ok) {
          throw new Error('Access check failed');
        }
        
        const data = await response.json();

        if (!data.hasAccess) {
          // Clear local storage if access revoked
          localStorage.removeItem('userEmail');
          localStorage.removeItem('hasAccess');
          setLocation('/');
        } else {
          setIsChecking(false);
        }
      } catch (error) {
        console.error('Access check failed:', error);
        // Deny access on error - clear storage and redirect
        localStorage.removeItem('userEmail');
        localStorage.removeItem('hasAccess');
        setLocation('/');
      }
    };

    checkAccess();
  }, [setLocation]);

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
