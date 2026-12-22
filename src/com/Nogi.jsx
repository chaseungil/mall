import List from "./List";
import Visual from "./Visual.jsx";

function Nogi() {
  return (
    <>
      <Visual category={"nogi"} />
      <div className="wrap">
        <h2>NOGI (래쉬가드)</h2>
        <List category="nogi" />
      </div>
    </>
  );
}

export default Nogi;
