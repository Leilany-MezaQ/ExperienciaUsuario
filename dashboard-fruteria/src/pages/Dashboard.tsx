import { Card, Col, Row, Statistic, Table } from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { api } from "../api/api";

interface Product {
  id: string;
  name: string;
  stock: number;
  expiration?: string;
  createdAt?: string;
}

interface EntryExit {
  id: string;
  productId: string;
  qty: number;
  date?: string;
}

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [entries, setEntries] = useState<EntryExit[]>([]);
  const [exits, setExits] = useState<EntryExit[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [p, e, s] = await Promise.all([
        api.get("/products"),
        api.get("/entries"),
        api.get("/exits"),
      ]);

      setProducts(p.data);
      setEntries(e.data.slice(-5)); // últimas 5 entradas
      setExits(s.data.slice(-5));   // últimas 5 salidas
    } catch (error) {
      console.error("Error cargando datos:", error);
    }
  };

  // 🔑 Lógica de caducidad
  const getStatus = (p: Product) => {
    const exp = p.expiration;
    if (!exp) return "ok";

    const today = dayjs().startOf("day");
    const expirationDate = dayjs(exp).startOf("day");

    if (expirationDate.isSame(today) || expirationDate.isBefore(today)) {
      return "expired";
    }

    const diff = expirationDate.diff(today, "day");
    if (diff <= 7) return "warning";

    return "ok";
  };

  // Indicadores
  const totalStock = products.reduce((a, b) => a + b.stock, 0);
  const expired = products.filter((p) => getStatus(p) === "expired");
  const expiring = products.filter((p) => getStatus(p) === "warning");
  const active = products.filter((p) => getStatus(p) === "ok");

  return (
    <div>
      <h1>Dashboard</h1>

      {/* 📊 Indicadores */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic title="Stock total" value={totalStock} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Productos vigentes"
              value={active.length}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Por caducar"
              value={expiring.length}
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Caducados"
              value={expired.length}
              valueStyle={{ color: "#ff4d4f" }}
            />
          </Card>
        </Col>
      </Row>

      {/* 📥 Entradas y Salidas recientes */}
      <Row gutter={16}>
        <Col span={12}>
          <Card title="Entradas recientes">
            <Table
              size="small"
              pagination={false}
              rowKey="id"
              dataSource={entries}
              columns={[
                {
                  title: "Producto",
                  dataIndex: "productId",
                  render: (id: string) => {
                    const prod = products.find((p) => p.id === id);
                    return prod ? prod.name : "Desconocido";
                  },
                },
                { title: "Cantidad", dataIndex: "qty" },
              ]}
            />
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Salidas recientes">
            <Table
              size="small"
              pagination={false}
              rowKey="id"
              dataSource={exits}
              columns={[
                {
                  title: "Producto",
                  dataIndex: "productId",
                  render: (id: string) => {
                    const prod = products.find((p) => p.id === id);
                    return prod ? prod.name : "Desconocido";
                  },
                },
                { title: "Cantidad", dataIndex: "qty" },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
