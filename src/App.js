import logo from "./logo.svg";
import "./App.css";
import "./index.css";
import ManageRequest from "./Components/ManageRequest";
import { Provider } from "react-redux";
import { useState, useEffect } from "react";

function App() {
  const [store, setStore] = useState(null);

  useEffect(() => {
    import("shell/store").then((mod) => setStore(mod.default));
  }, []);

  if (!store) return <div>Loading store...</div>;
  return (
    <Provider store={store}>
      <ManageRequest />
    </Provider>
  );
}

export default App;
