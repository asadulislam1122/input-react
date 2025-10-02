import "./App.css";
import ControlFaild from "./components/ControlFaild/ControlFaild";
import FromAction from "./components/FormAction/FromAction";
import SimpleForm from "./components/Simpole/SimpleForm";
import ProductMenegment from "./productManegment/ProductMenegment";

function App() {
  return (
    <>
      <h2 className="font-bold text-xl">
        <span className="text-pink-400">Explore</span>{" "}
        <span className="text-indigo-400">
          tha react <span className="text-pink-400">F</span>orm
        </span>
      </h2>
      {/* <SimpleForm></SimpleForm> */}
      {/* <FromAction></FromAction> */}
      {/* <ControlFaild></ControlFaild> */}
      <ProductMenegment></ProductMenegment>
    </>
  );
}

export default App;
