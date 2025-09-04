import { useParams } from 'wouter';
import { BookViewer } from '@/components/BookViewer';

export default function BookReader() {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Invalid book</h2>
          <p className="text-muted-foreground">No book slug provided.</p>
        </div>
      </div>
    );
  }

  return <BookViewer bookSlug={slug} />;
}
