import { Outlet } from "react-router-dom"


const MainLayouts = () => {
  return (
    <div>
        <div>
            Navbar
        </div>

            <Outlet></Outlet>
            
        <div>
            footer
        </div>
    </div>
  )
}

export default MainLayouts