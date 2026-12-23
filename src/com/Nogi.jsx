import List from "./List";
import Visual from "./Visual.jsx";

function Nogi() {
  return (
    <>
      <Visual category={"nogi"} />
      <h2>NOGI (래쉬가드)</h2>
      <div className="wrap">
        <List category="nogi" />
      </div>
    </>
  );
}

export default Nogi;
