import { useState, useEffect, useRef, memo, useCallback } from 'react';
import { symbolsData, SymbolCategory } from '../data/symbols';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// Memoize individual symbol buttons to prevent re-rendering them when sidebar active state changes
const SymbolItem = memo(({ char, onCopy }: { char: string; onCopy: (char: string) => void }) => {
  return (
    <Button
      variant="outline"
      className="size-10 text-lg font-medium hover:border-primary hover:bg-accent transition-colors"
      onClick={() => onCopy(char)}
      title={`点击复制: ${char}`}
    >
      {char}
    </Button>
  );
});
SymbolItem.displayName = 'SymbolItem';

const CategorySection = memo(({ data, onCopy, sectionRef }: { data: SymbolCategory; onCopy: (char: string) => void; sectionRef: (el: HTMLDivElement | null) => void }) => {
  return (
    <div
      className="mb-8 scroll-mt-6"
      data-category={data.category}
      ref={sectionRef}
    >
      <h2 className="text-base font-medium mb-3 pb-2 border-b text-foreground">{data.category}</h2>
      <div className="flex flex-wrap gap-2">
        {data.symbols.map((char, index) => (
          <SymbolItem key={`${char}-${index}`} char={char} onCopy={onCopy} />
        ))}
      </div>
    </div>
  );
});
CategorySection.displayName = 'CategorySection';

const Sidebar = memo(({ activeCategory, onSelect }: { activeCategory: string; onSelect: (category: string) => void }) => {
  return (
    <ScrollArea className="w-48 sm:w-56 border-l bg-muted/20 h-full flex-shrink-0">
      <div className="flex flex-col py-4">
        {symbolsData.map((data) => {
          const isActive = activeCategory === data.category;
          return (
            <button
              key={data.category}
              onClick={() => onSelect(data.category)}
              className={cn(
                "cursor-pointer px-5 py-3 text-sm text-left transition-colors hover:bg-muted hover:text-foreground border-l-2",
                isActive
                  ? "border-primary bg-muted/80 text-primary font-medium"
                  : "border-transparent text-muted-foreground"
              )}
            >
              {data.category}
            </button>
          );
        })}
      </div>
    </ScrollArea>
  );
});
Sidebar.displayName = 'Sidebar';

export default function SpecialChars() {
  const [activeCategory, setActiveCategory] = useState<string>(symbolsData[0].category);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());

  const isClickScrolling = useRef(false);

  // Using useCallback for event handlers to maintain referential equality for memoized children
  const handleCopy = useCallback((char: string) => {
    let success = false;
    
    if (window.ztools && window.ztools.copyText) {
      success = window.ztools.copyText(char);
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(char);
      success = true;
    }

    if (success) {
      toast.success(`已复制: ${char}`);
    } else {
      toast.error(`复制失败`);
    }
  }, []);

  const scrollToCategory = useCallback((category: string) => {
    isClickScrolling.current = true;
    setActiveCategory(category);
    
    const el = sectionRefs.current.get(category);
    if (el && mainContentRef.current) {
      mainContentRef.current.scrollTo({
        top: el.offsetTop - 20,
        behavior: 'smooth'
      });
      
      // Reset the flag after smooth scroll finishes (approx 800ms is safe for smooth scrolling)
      setTimeout(() => {
        isClickScrolling.current = false;
      }, 800);
    }
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: mainContentRef.current,
      rootMargin: '-20px 0px -80% 0px',
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      // Don't update active category from observer if we are currently auto-scrolling from a click
      if (isClickScrolling.current) return;
      
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const category = entry.target.getAttribute('data-category');
          if (category) {
            setActiveCategory(category);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Update Map ref correctly without mutating refs object directly in render
  const setSectionRef = useCallback((category: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current.set(category, el);
  }, []);

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-background text-foreground">
      <ScrollArea 
        className="flex-1 h-full" 
        viewportRef={mainContentRef}
      >
        <div className="p-4 sm:p-6">
          {symbolsData.map((data) => (
            <CategorySection
              key={data.category}
              data={data}
              onCopy={handleCopy}
              sectionRef={setSectionRef(data.category)}
            />
          ))}
        </div>
      </ScrollArea>

      <Sidebar 
        activeCategory={activeCategory} 
        onSelect={scrollToCategory} 
      />
    </div>
  );
}