type ShimmerUiProps = {
  variant?: "text" | "rectangular" | "circular";
  width?: number | string;
  height?: number | string;
  borderRadius?: number | string;
  sx?: any;
};

const ShimmerUi = (props: ShimmerUiProps) => {
  const variantStyles = {
    text: {
      width: props.width || "100%",
      height: props.height || "1rem",
      borderRadius: props.borderRadius || "0.25rem",
    },
    rectangular: {
      width: props.width || "100%",
      height: props.height || "100%",
      borderRadius: props.borderRadius || "0.25rem",
    },
    circular: {
      width: props.width || "100%",
      height: props.height || "100%",
      borderRadius: props.borderRadius || "50%",
    },
  };

  return (
    <div
      style={{
        background: "#e0e0e0",
        ...variantStyles[props.variant || "text"],
        ...props.sx,
      }}
    ></div>
  );
};

export default ShimmerUi;
