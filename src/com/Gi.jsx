import List from "./List";
import Visual from "./Visual.jsx";

function Gi() {
  return (
    <>
      <Visual category={"gi"} />
      <div className="wrap">
        <h2>GI (도복)</h2>
        <List category="gi" />
      </div>
    </>
  );
}

export default Gi;
