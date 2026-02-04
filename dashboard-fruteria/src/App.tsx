import { Layout, ConfigProvider } from "antd";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Entries from "./pages/Entries";
import Exits from "./pages/Exits";
import Expiration from "./pages/Expiration";
import { theme } from "./styles/theme";

const { Sider, Content } = Layout;

export default function App() {
  return (
    <ConfigProvider theme={theme}>
      <BrowserRouter>
        <Layout style={{ minHeight: "100vh", background: "#faf5ff" }}>
          <Sider
            width={230}
            style={{
              background: "linear-gradient(180deg, #fbcfe8, #e9d5ff)",
              paddingTop: 20
            }}
          >
            <Sidebar />
          </Sider>

          <Content
            style={{
              padding: "32px",
              background: "#faf5ff",
              overflowY: "auto"
            }}
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/entries" element={<Entries />} />
              <Route path="/exits" element={<Exits />} />
              <Route path="/expiration" element={<Expiration />} />
            </Routes>
          </Content>
        </Layout>
      </BrowserRouter>
    </ConfigProvider>
  );
}
