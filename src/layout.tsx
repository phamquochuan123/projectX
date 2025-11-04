import { Outlet } from "react-router";
import AppHeader from "./conponents/layout/appheader";
import AppFooter from "./conponents/layout/app.footer";
import { App } from "antd";

const AppLayout = () => {
    return (
        <App>
            <AppHeader />
            <Outlet />
            <AppFooter />
        </App>
    )
}

export default AppLayout;