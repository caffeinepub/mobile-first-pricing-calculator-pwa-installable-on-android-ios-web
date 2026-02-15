import { ReactNode, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompactSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  icon?: ReactNode;
  compact?: boolean;
}

export function CompactSection({ title, children, defaultOpen = false, icon, compact = false }: CompactSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Card className={compact ? 'compact-card' : ''}>
      <CardHeader className={compact ? 'compact-card-header' : 'pb-2'}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon}
            <CardTitle className="text-sm">{title}</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="h-7 w-7 p-0">
            {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </Button>
        </div>
      </CardHeader>
      {isOpen && <CardContent className={compact ? 'compact-card-content' : 'pt-0'}>{children}</CardContent>}
    </Card>
  );
}
