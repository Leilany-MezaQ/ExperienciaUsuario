import { Menu } from "antd";
import {
  AppstoreOutlined,
  ShoppingOutlined,
  PlusCircleOutlined,
  MinusCircleOutlined,
  ClockCircleOutlined
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  return (
    <Menu
      selectedKeys={[location.pathname]}
      mode="inline"
      style={{
        background: "transparent",
        border: "none",
        fontWeight: 500
      }}
      items={[
        {
          key: "/",
          icon: <AppstoreOutlined />,
          label: <Link to="/">Dashboard</Link>
        },
        {
          key: "/products",
          icon: <ShoppingOutlined />,
          label: <Link to="/products">Productos</Link>
        },
        {
          key: "/entries",
          icon: <PlusCircleOutlined />,
          label: <Link to="/entries">Entradas</Link>
        },
        {
          key: "/exits",
          icon: <MinusCircleOutlined />,
          label: <Link to="/exits">Salidas</Link>
        },
        {
          key: "/expiration",
          icon: <ClockCircleOutlined />,
          label: <Link to="/expiration">Caducidad</Link>
        }
      ]}
    />
  );
}
