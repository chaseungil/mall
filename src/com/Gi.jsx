import List from "./List";
import Visual from "./Visual.jsx";

function Gi() {
  return (
    <>
      <Visual category={"gi"} />
      <h2>GI (도복)</h2>
      <div className="wrap">
        <List category="gi" />
      </div>
    </>
  );
}

export default Gi;
