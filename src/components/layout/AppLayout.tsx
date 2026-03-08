import { Outlet } from "react-router-dom";
import { Layout } from "antd";
import { Sidebar } from "./Sidebar.tsx";
import { AppHeader } from "./Header.tsx";

const { Header, Sider, Content } = Layout;

export function AppLayout() {
  return (
    <Layout style={{ minHeight: "100vh", width: "100vw" }}>
      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "#fff",
          padding: "0 24px",
          borderBottom: "1px solid #f0f0f0",
          display: "flex",
          alignItems: "center",
          width: "100%",
        }}
      >
        <AppHeader />
      </Header>
      <Layout hasSider>
        <Sider
          width={220}
          style={{
            background: "#fff",
            minHeight: "calc(100vh - 64px)",
            overflow: "auto",
          }}
          breakpoint="lg"
          collapsedWidth={0}
        >
          <Sidebar />
        </Sider>
        <Content
          style={{
            padding: 24,
            background: "#f5f5f5",
            minHeight: "calc(100vh - 64px)",
            flex: 1,
            overflow: "auto",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
