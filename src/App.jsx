import StyledCursor from "@components/StyledCursor"
import { CustomCursorManager } from "@context/CustomCursorContext"
import Home from "@pages/Home"

function App() {
  return (
    <CustomCursorManager>
      <StyledCursor />
      <Home />
    </CustomCursorManager>
  )
}

export default App
