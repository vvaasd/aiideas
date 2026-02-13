import MarqueeLib, { type MarqueeProps } from 'react-fast-marquee';
type MarqueeComponent = React.FC<MarqueeProps>;
const MarqueeComp =
  ((MarqueeLib as unknown as { default: MarqueeComponent })
    .default as MarqueeComponent) || MarqueeLib;

type InfiniteScrollProps = MarqueeProps;

export const Marquee = ({ children, ...props }: InfiniteScrollProps) => {
  return (
    <MarqueeComp {...props} speed={200}>
      {children}
    </MarqueeComp>
  );
};
