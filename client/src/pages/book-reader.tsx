import { useParams } from 'wouter';
import { BookViewer } from '@/components/BookViewer';
import { ReadingMode } from '@/components/ReadingModeSelector';
import { AccessControl } from '@/components/AccessControl';

function BookReaderContent() {
  const { slug, mode } = useParams<{ slug: string; mode: string }>();
  
  if (!slug || !mode) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Invalid book</h2>
          <p className="text-muted-foreground">Missing book slug or reading mode.</p>
        </div>
      </div>
    );
  }

  const readingMode = mode as ReadingMode;
  if (readingMode !== 'listen-and-read' && readingMode !== 'read-by-myself') {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Invalid reading mode</h2>
          <p className="text-muted-foreground">Please select a valid reading mode.</p>
        </div>
      </div>
    );
  }

  return <BookViewer bookSlug={slug} readingMode={readingMode} />;
}

export default function BookReader() {
  return (
    <AccessControl>
      <BookReaderContent />
    </AccessControl>
  );
}
