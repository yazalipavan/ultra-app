type ItemProps = {
  title: string;
  imageUrl: string;
};
const Item = ({ title, imageUrl }: ItemProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        marginBottom: "1rem",
      }}
    >
      <img
        src={imageUrl}
        alt={title}
        style={{ width: "150px", height: "150px", border: "1px solid #000000" }}
      />
      <h3>{title}</h3>
    </div>
  );
};

export default Item;
