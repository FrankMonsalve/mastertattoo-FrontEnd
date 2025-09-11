import React, { useEffect, useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from "primereact/toast";

import servicioService from "../services/ServicioService";
import { useCarrito } from "../context/CarritoContext"; // ✅ Importar contexto

export default function ServiciosPage() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedServicio, setSelectedServicio] = useState({
    nombre: "",
    descripcion: "",
    precio: null,
  });
  const [saving, setSaving] = useState(false);

  const toast = useRef(null);

  // ✅ Carrito
  const { addToCarrito } = useCarrito();

  useEffect(() => {
    loadServicios();
  }, []);

  const loadServicios = () => {
    setLoading(true);
    servicioService
      .getAllServicios()
      .then((res) => {
        setServicios(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudieron cargar los servicios",
          life: 3000,
        });
      });
  };

  const openNew = () => {
    setSelectedServicio({ nombre: "", descripcion: "", precio: null });
    setEditMode(false);
    setDialogVisible(true);
  };

  const editServicio = (servicio) => {
    setSelectedServicio(servicio);
    setEditMode(true);
    setDialogVisible(true);
  };

  const saveServicio = () => {
    if (!selectedServicio.nombre.trim()) {
      toast.current.show({
        severity: "warn",
        summary: "Atención",
        detail: "El nombre es obligatorio",
        life: 3000,
      });
      return;
    }
    if (selectedServicio.precio === null || selectedServicio.precio <= 0) {
      toast.current.show({
        severity: "warn",
        summary: "Atención",
        detail: "El precio debe ser mayor a cero",
        life: 3000,
      });
      return;
    }

    setSaving(true);

    const savePromise = editMode
      ? servicioService.updateServicio(selectedServicio.id, selectedServicio)
      : servicioService.createServicio(selectedServicio);

    savePromise
      .then(() => {
        setDialogVisible(false);
        toast.current.show({
          severity: "success",
          summary: "Éxito",
          detail: "Servicio guardado",
          life: 3000,
        });
        loadServicios();
      })
      .catch(() => {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo guardar el servicio",
          life: 3000,
        });
      })
      .finally(() => {
        setSaving(false);
      });
  };

  const removeServicio = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este servicio?")) {
      servicioService
        .deleteServicio(id)
        .then(() => {
          toast.current.show({
            severity: "success",
            summary: "Éxito",
            detail: "Servicio eliminado",
            life: 3000,
          });
          loadServicios();
        })
        .catch(() => {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "No se pudo eliminar el servicio",
            life: 3000,
          });
        });
    }
  };

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <h2>Servicios</h2>
      <Button
        label="Nuevo Servicio"
        icon="pi pi-plus"
        onClick={openNew}
        className="mb-3"
        disabled={saving}
      />

      <DataTable
        value={servicios}
        loading={loading}
        paginator
        rows={5}
        dataKey="id"
      >
        <Column field="id" header="ID" sortable />
        <Column field="nombre" header="Nombre" sortable />
        <Column field="descripcion" header="Descripción" />
        <Column
          field="precio"
          header="Precio"
          body={(row) =>
            row.precio.toLocaleString("es-CO", {
              style: "currency",
              currency: "COP",
            })
          }
        />
        <Column
          header="Acciones"
          body={(rowData) => (
            <>
              <Button
                icon="pi pi-pencil"
                rounded
                outlined
                className="mr-2"
                disabled={saving}
                onClick={() => editServicio(rowData)}
              />
              <Button
                icon="pi pi-trash"
                rounded
                outlined
                severity="danger"
                disabled={saving}
                onClick={() => removeServicio(rowData.id)}
              />
              {/* ✅ Botón para agregar al carrito */}
              <Button
                icon="pi pi-shopping-cart"
                rounded
                outlined
                severity="success"
                className="ml-2"
                onClick={() => addToCarrito(rowData)}
              />
            </>
          )}
        />
      </DataTable>

      <Dialog
        visible={dialogVisible}
        header={editMode ? "Editar Servicio" : "Nuevo Servicio"}
        onHide={() => setDialogVisible(false)}
        footer={
          <>
            <Button
              label="Cancelar"
              icon="pi pi-times"
              onClick={() => setDialogVisible(false)}
              disabled={saving}
            />
            <Button
              label="Guardar"
              icon="pi pi-check"
              onClick={saveServicio}
              disabled={saving}
            />
          </>
        }
      >
        <div className="p-fluid">
          <label>Nombre</label>
          <InputText
            value={selectedServicio.nombre}
            onChange={(e) =>
              setSelectedServicio({
                ...selectedServicio,
                nombre: e.target.value,
              })
            }
            disabled={saving}
          />

          <label>Descripción</label>
          <InputText
            value={selectedServicio.descripcion}
            onChange={(e) =>
              setSelectedServicio({
                ...selectedServicio,
                descripcion: e.target.value,
              })
            }
            disabled={saving}
          />

          <label>Precio</label>
          <InputNumber
            value={selectedServicio.precio}
            onValueChange={(e) =>
              setSelectedServicio({ ...selectedServicio, precio: e.value })
            }
            mode="currency"
            currency="COP"
            locale="es-CO"
            disabled={saving}
            min={0}
          />
        </div>
      </Dialog>
    </div>
  );
}
