import List from "./List.jsx";
import Visual from "./Visual.jsx";

function ProductAll() {
  return (
    <>
      <Visual category={"main"} />
      <div className="wrap">
        <h2>전체상품</h2>
        <List category="전체" />
      </div>
    </>
  );
}

export default ProductAll;
