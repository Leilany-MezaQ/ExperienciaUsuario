import { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, InputNumber, DatePicker } from "antd";
import dayjs from "dayjs";
import { api } from "../api/api";

interface Product {
  id: string; // ahora usamos string, pero será un número consecutivo
  name: string;
  stock: number;
  expiration: string;
  createdAt: string;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form] = Form.useForm();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // --- Cargar productos ---
  const loadProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      setSuccessMessage("No se pudieron cargar los productos");
      setSuccessModalOpen(true);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // --- Crear / Editar ---
  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setFormModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    form.setFieldsValue({
      ...product,
      expiration: dayjs(product.expiration),
    });
    setFormModalOpen(true);
  };

  const saveProduct = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        ...values,
        expiration: values.expiration.format("YYYY-MM-DD"),
      };

      if (editing) {
        // EDITAR
        await api.put(`/products/${editing.id}`, { ...editing, ...payload });
        setSuccessMessage(`"${payload.name}" se editó correctamente`);
      } else {
        // AGREGAR con ID numérico consecutivo
        const maxId = products.length > 0 ? Math.max(...products.map(p => Number(p.id))) : 0;
        const newId = (maxId + 1).toString();

        await api.post("/products", {
          id: newId,
          createdAt: dayjs().format("YYYY-MM-DD"),
          ...payload,
        });
        setSuccessMessage(`"${payload.name}" se agregó correctamente`);
      }

      setFormModalOpen(false);
      setSuccessModalOpen(true);
      loadProducts();
    } catch (error) {
      setSuccessMessage("Error al guardar el producto");
      setSuccessModalOpen(true);
    }
  };

  // --- Eliminar ---
  const showDeleteModal = (product: Product) => {
    setSelectedProduct(product);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedProduct) return;

    try {
      await api.delete(`/products/${selectedProduct.id}`);
      setSuccessMessage(`"${selectedProduct.name}" se eliminó correctamente`);
      setDeleteModalOpen(false);
      setSelectedProduct(null);
      setSuccessModalOpen(true);
      loadProducts();
    } catch (error) {
      setSuccessMessage("No se pudo eliminar el producto");
      setDeleteModalOpen(false);
      setSuccessModalOpen(true);
    }
  };

  // --- Render columna Caducidad ---
  const renderExpiration = (date: string) => {
    const today = dayjs().startOf("day");
    const exp = dayjs(date).startOf("day");
    const diff = exp.diff(today, "day");

    if (diff <= 0) return "❌ Caducado";
    if (diff <= 7) return "⚠ Por caducar";
    return "✅ Vigente";
  };

  return (
    <>
      {/* Botón Agregar */}
      <Button type="primary" onClick={openCreate} style={{ marginBottom: 16 }}>
        Agregar producto
      </Button>

      {/* Tabla de productos */}
      <Table
        rowKey="id"
        dataSource={products}
        columns={[
          { title: "Nombre", dataIndex: "name" },
          { title: "Stock", dataIndex: "stock" },
          {
            title: "Caducidad",
            dataIndex: "expiration",
            render: renderExpiration,
          },
          {
            title: "Acciones",
            render: (_, record) => (
              <>
                <Button onClick={() => openEdit(record)}>Editar</Button>
                <Button
                  danger
                  style={{ marginLeft: 8 }}
                  onClick={() => showDeleteModal(record)}
                >
                  Eliminar
                </Button>
              </>
            ),
          },
        ]}
      />

      {/* Modal Crear / Editar */}
      <Modal
        open={formModalOpen}
        title={editing ? "Editar producto" : "Agregar producto"}
        onCancel={() => setFormModalOpen(false)}
        onOk={saveProduct}
        okText="Guardar"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Nombre" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="expiration"
            label="Fecha de caducidad"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal Confirmación Eliminar */}
      <Modal
        open={deleteModalOpen}
        title="¿Eliminar producto?"
        onOk={handleDelete}
        onCancel={() => setDeleteModalOpen(false)}
        okText="Sí, eliminar"
        okType="danger"
        cancelText="Cancelar"
      >
        <p>¿Seguro que deseas eliminar "{selectedProduct?.name}"?</p>
      </Modal>

      {/* Modal Éxito / Error */}
      <Modal
        open={successModalOpen}
        title="¡Aviso!"
        onOk={() => setSuccessModalOpen(false)}
        onCancel={() => setSuccessModalOpen(false)}
        okText="Aceptar"
      >
        <p>{successMessage}</p>
      </Modal>
    </>
  );
}
