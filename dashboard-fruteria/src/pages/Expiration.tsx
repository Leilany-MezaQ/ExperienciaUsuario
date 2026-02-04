import { Card, Table, Tag } from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { api } from "../api/api";

interface Product {
  id: string | number;
  name: string;
  stock: number;
  expiration?: string;
  expiresAt?: string;
  createdAt?: string;
}

export default function Expiration() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  const getExpirationDate = (p: Product) =>
    p.expiresAt || p.expiration || null;

  const getStatus = (p: Product) => {
    const exp = getExpirationDate(p);
    if (!exp) return { text: "Sin fecha", color: "default" };

    const today = dayjs().startOf("day");
    const expirationDate = dayjs(exp).startOf("day");

    if (expirationDate.isSame(today) || expirationDate.isBefore(today)) {
      return { text: "Caducado", color: "red" };
    }

    const diff = expirationDate.diff(today, "day");
    if (diff <= 7) return { text: "Por caducar", color: "orange" };

    return { text: "Vigente", color: "green" };
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Producto", dataIndex: "name" },
    { title: "Stock", dataIndex: "stock" },
    {
      title: "Fecha creación",
      render: (_: any, p: Product) =>
        p.createdAt ? dayjs(p.createdAt).format("DD/MM/YYYY") : "-"
    },
    {
      title: "Fecha caducidad",
      render: (_: any, p: Product) => {
        const exp = getExpirationDate(p);
        return exp ? dayjs(exp).format("DD/MM/YYYY") : "-";
      }
    },
    {
      title: "Estado",
      render: (_: any, p: Product) => {
        const status = getStatus(p);
        return <Tag color={status.color}>{status.text}</Tag>;
      }
    }
  ];

  return (
    <div>
      <h1>Caducidad</h1>
      <Card variant="outlined" style={{ borderRadius: 16 }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={products}
          pagination={false}
        />
      </Card>
    </div>
  );
}
