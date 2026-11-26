import ProductCard from "./ProductCard";
import badrijani from "./assets/badrijani.jpg";
import puri from "./assets/puri.jpg";

function App() {
  return (
    <div style={{ display: "flex", gap: 20, padding: 20 }}>
      <ProductCard
        image={badrijani}
        title="Овощной салат по-тбилисски"
        description="Салат со свежими овощами, крымским луком, листом салата и ореховой заправкой."
        price={315}
      />
      <ProductCard
        image={puri}
        title="Винегрет с ореховой заправкой"
        description="Салат из отварных овощей и капустой по-гурийски с ореховой заправкой."
        price={95}
      />
    </div>
  );
}

export default App;
