import { QUOTES } from './quotes';

interface QuotesFooterProps {
  quoteIdx: number;
}

export const QuotesFooter = ({ quoteIdx }: QuotesFooterProps) => (
  <div className="py-2.5 text-center select-none border-t border-[#F3EFE9]/5">
    <p
      key={quoteIdx}
      className="text-[10px] text-[#F3EFE9]/40 font-sans font-light italic leading-relaxed animate-quote-fade"
    >
      {QUOTES[quoteIdx]}
    </p>
  </div>
);
