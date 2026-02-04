import { Card, Form, InputNumber, Button, Modal, App } from "antd";
import { api } from "../api/api";

export default function Exits() {
  const { message, modal } = App.useApp();

  const onFinish = async (values: any) => {
    try {
      const res = await api.get("/products");
      const products = res.data;

      const product = products.find(
        (p: any) => Number(p.id) === Number(values.id)
      );

      if (!product) {
        message.error("Producto no encontrado");
        return;
      }

      const qty = Number(values.qty);

      if (product.stock < qty) {
        message.warning("Stock insuficiente");
        return;
      }

      await api.patch(`/products/${product.id}`, {
        stock: product.stock - qty,
      });

      await api.post("/exits", {
        productId: product.id,
        qty,
        date: new Date().toISOString(),
      });

      modal.success({
        title: "Salida registrada",
        content: "El stock fue descontado correctamente",
      });
    } catch {
      message.error("Error al registrar salida");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", paddingTop: 40 }}>
      <div style={{ width: 420 }}>
        <h1>Salidas</h1>

        <Card variant="outlined">
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="ID del producto"
              name="id"
              rules={[{ required: true }]}
            >
              <InputNumber style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item
              label="Cantidad"
              name="qty"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>

            <Button danger type="primary" htmlType="submit" block>
              Registrar salida
            </Button>
          </Form>
        </Card>
      </div>
    </div>
  );
}
