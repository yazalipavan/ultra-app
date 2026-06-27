"use client";
import { useCallback, useState, useRef } from "react";
import Button from "@ultra-app/ui/components/Button";
import ShimmerUi from "@ultra-app/ui/components/ShimmerUi";
import DebouncedInput from "@ultra-app/ui/components/DebouncedInput";
import InfiniteScroller from "@ultra-app/ui/components/InfiniteScroller";
import ItemLoading from "../components/ItemLoading";
import Item from "../components/Item";

export default function App1() {
  const [data, setData] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const offset = 10;
  const controllerRef = useRef<AbortController | null>(null);
  const getData = useCallback(
    async (search: string = query, page: number = 1) => {
      setLoading(true);
      const limit = offset;
      const skip = (page - 1) * offset;
      controllerRef.current?.abort();
      try {
        controllerRef.current = new AbortController();
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${query}&limit=${limit}&skip=${skip}`,
          {
            signal: controllerRef.current.signal,
          },
        );
        const data = await response.json();
        console.log(data);
        setData((prevData) => {
          if (page === 1) {
            return data.products;
          }
          return [...prevData, ...data.products];
        });
        setHasMore(data.products.length > 0);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    },
    [query],
  );

  return (
    <div>
      <h1 className="text-4xl font-bold">App 1</h1>

      <Button appName="App 1" />

      <ShimmerUi
        variant="circular"
        width={50}
        height={50}
        sx={{ marginBottom: "1rem" }}
      />
      <ShimmerUi
        variant="text"
        width={"80%"}
        height={20}
        sx={{ marginBottom: "1rem" }}
      />
      <ShimmerUi
        variant="rectangular"
        width={"100%"}
        height={100}
        sx={{ marginBottom: "1rem" }}
      />

      <DebouncedInput
        placeholder="Type something..."
        name="search"
        getData={getData}
        query={query}
        handleQueryChange={(value) => setQuery(value)}
        delay={1000}
      />

      <InfiniteScroller
        data={data}
        getData={getData}
        query={query}
        loadingComponent={ItemLoading}
        loading={loading}
        hasMore={hasMore}
      >
        {data.map((item) => (
          <Item
            key={`${item.id}-${item.title}`}
            title={item.title}
            imageUrl={item.thumbnail}
          />
        ))}
      </InfiniteScroller>
    </div>
  );
}
