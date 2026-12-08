import { ThemeProvider } from "../context/ThemeContext";
import ThemeButton from "./ThemeButton";
function Navbar(){
    return(
        <nav>
            <h2> Theme Switcher</h2>
            <ThemeButton />
        </nav>
    )
}
export default Navbar;