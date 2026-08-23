import PrivateRoutes from "./routes/PrivateRoutes"
import PublicRoutes from "./routes/PublicRoutes"

function App() {
  return (
    <>
      <PublicRoutes/>
      <PrivateRoutes/>
      
    </>
  )
}

export default App