import AppRoutes from "./routes/Routes";
import Navbar from "./components/Nav";

function App () {

   
    return (
<>
  <div className="fixed inset-0 -z-10 bg-slate-950 bg-[radial-gradient(#444444_1px,transparent_1px)] [background-size:50px_50px]" />

  <Navbar />
  <AppRoutes />
</>        );
}

export default App;
