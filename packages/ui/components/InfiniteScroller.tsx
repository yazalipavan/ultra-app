import { useEffect, useRef } from "react";

interface InfiniteScrollerProps {
  data: any[];
  getData: (query: string, page: number) => void;
  query: string;
  loadingComponent: React.ComponentType;
  children?: React.ReactNode;
  loading?: boolean;
  hasMore?: boolean;
}

const InfiniteScroller = (props: InfiniteScrollerProps) => {
  const {
    data,
    getData,
    query,
    loadingComponent: LoadingComponent,
    children,
    loading,
    hasMore,
  } = props;

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          console.log("Fetching more data...");
          getData(query, pageRef.current++);
        }
      },
      { root: null, threshold: 0.5, rootMargin: "10px" },
    );
    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }
    return () => observer.disconnect();
  }, [loading]);

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <>
      {children}
      <div ref={sentinelRef}></div>
    </>
  );
};

export default InfiniteScroller;

// useEffect(() => {
//   const handleScroll = throttle(() => {
//     console.log("Scroll Event");
//   }, 300);

//   window.addEventListener(
//     "scroll",
//     handleScroll
//   );

//   return () => {
//     window.removeEventListener(
//       "scroll",
//       handleScroll
//     );
//   };
// }, []);

// export function throttle<T extends (...args: any[]) => void>(
//   callback: T,
//   delay: number
// ): (...args: Parameters<T>) => void {
//   let lastExecutionTime = 0;

//   return (...args: Parameters<T>) => {
//     const now = Date.now();

//     if (now - lastExecutionTime >= delay) {
//       lastExecutionTime = now;
//       callback(...args);
//     }
//   };
// }
