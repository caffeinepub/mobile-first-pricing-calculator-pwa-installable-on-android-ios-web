import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Share2, Check, Copy } from 'lucide-react';
import { shareOrCopy, ShareData, ComparisonShareData, generateShareText, generateComparisonShareText } from '@/lib/share';

interface ShareExportProps {
  data: ShareData | ComparisonShareData;
  isComparison: boolean;
}

export function ShareExport({ data, isComparison }: ShareExportProps) {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [method, setMethod] = useState<'share' | 'clipboard'>('share');

  const handleShare = async () => {
    const text = isComparison ? generateComparisonShareText(data as ComparisonShareData) : generateShareText(data as ShareData);

    const result = await shareOrCopy(text);
    setMethod(result.method);
    setStatus(result.success ? 'success' : 'error');

    if (result.success) {
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="space-y-3">
      <Button onClick={handleShare} variant="default" className="w-full" disabled={status === 'success'}>
        {status === 'success' ? (
          <>
            <Check className="h-4 w-4 mr-2" />
            {method === 'clipboard' ? 'Copied to Clipboard' : 'Shared'}
          </>
        ) : (
          <>
            {method === 'clipboard' ? <Copy className="h-4 w-4 mr-2" /> : <Share2 className="h-4 w-4 mr-2" />}
            Share / Export
          </>
        )}
      </Button>
      {status === 'error' && <p className="text-xs text-destructive">Failed to share. Please try again.</p>}
      <p className="text-xs text-muted-foreground">Share via WhatsApp, messages, or copy to clipboard</p>
    </div>
  );
}
