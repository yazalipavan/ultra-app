import ShimmerUi from "@ultra-app/ui/components/ShimmerUi";

const ItemLoading = () => {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index}>
          <ShimmerUi variant="rectangular" width={"100px"} height={"100px"} />
          <ShimmerUi
            variant="text"
            width={"100px"}
            height={20}
            sx={{ marginTop: "0.5rem" }}
          />
        </div>
      ))}
    </>
  );
};

export default ItemLoading;
