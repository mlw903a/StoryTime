import { useParams, useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Book } from '@shared/schema';
import { ReadingModeSelector, ReadingMode } from '@/components/ReadingModeSelector';
import { AccessControl } from '@/components/AccessControl';

function ModeSelectContent() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  
  // Fetch book data to show title
  const { data: book, isLoading } = useQuery<Book>({
    queryKey: ['/api/books', slug],
    enabled: !!slug,
  });

  const handleModeSelect = (mode: ReadingMode) => {
    if (slug) {
      setLocation(`/book/${slug}/read/${mode}`);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading book...</p>
        </div>
      </div>
    );
  }

  if (!slug || !book) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Book not found</h2>
          <p className="text-muted-foreground">The requested book could not be loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <ReadingModeSelector 
      bookTitle={book.title}
      bookSlug={slug}
      onModeSelect={handleModeSelect}
    />
  );
}

export default function ModeSelect() {
  return (
    <AccessControl>
      <ModeSelectContent />
    </AccessControl>
  );
}