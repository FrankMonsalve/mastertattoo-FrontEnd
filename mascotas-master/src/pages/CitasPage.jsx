import React, { useEffect, useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Calendar } from "primereact/calendar";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";

import { CitaService } from "../services/CitaService";
import { ClienteService } from "../services/ClienteService";
import servicioService from "../services/ServicioService";

export default function CitasPage() {
  const citaService = new CitaService();
  const clienteService = new ClienteService();

  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedCita, setSelectedCita] = useState(null);
  const [saving, setSaving] = useState(false);

  const [clientes, setClientes] = useState([]);
  const [servicios, setServicios] = useState([]);

  const toast = useRef(null);

  const estadoOptions = [
    { label: "Pendiente", value: "PENDIENTE" },
    { label: "Confirmada", value: "CONFIRMADA" },
    { label: "Cancelada", value: "CANCELADA" },
  ];

  useEffect(() => {
    loadCitas();
    loadClientes();
    loadServicios();
  }, []);

  const loadCitas = () => {
    setLoading(true);
    citaService
      .getAll()
      .then((data) => {
        setCitas(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo cargar las citas",
          life: 3000,
        });
      });
  };

  const loadClientes = () => {
    clienteService
      .getAll()
      .then((data) => {
        setClientes(
          data.map((c) => ({
            label: c.nombre,
            value: c.id_cliente,
          }))
        );
      })
      .catch(() => {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo cargar los clientes",
          life: 3000,
        });
      });
  };

  const loadServicios = () => {
    servicioService
      .getAllServicios()
      .then((res) => {
        setServicios(
          res.data.map((s) => ({
            label: s.nombre,
            value: s.id,
          }))
        );
      })
      .catch(() => {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo cargar los servicios",
          life: 3000,
        });
      });
  };

  const openNew = () => {
    setSelectedCita({
      clienteId: null,
      servicioId: null,
      fechaHora: null,
      estado: "PENDIENTE",
    });
    setEditMode(false);
    setDialogVisible(true);
  };

  const editCita = (cita) => {
    setSelectedCita({
      id: cita.id,
      clienteId: cita.cliente?.id_cliente || null,
      servicioId: cita.servicio?.id || null,
      fechaHora: cita.fechaHora,
      estado: cita.estado,
    });
    setEditMode(true);
    setDialogVisible(true);
  };

  const saveCita = () => {
    if (!selectedCita.clienteId || !selectedCita.servicioId || !selectedCita.fechaHora) {
      toast.current.show({
        severity: "warn",
        summary: "Atención",
        detail: "Debe completar todos los campos",
        life: 3000,
      });
      return;
    }

    setSaving(true);

    const payload = {
      clienteId: selectedCita.clienteId,
      servicioId: selectedCita.servicioId,
      fechaHora: selectedCita.fechaHora,
      estado: selectedCita.estado,
    };

    const savePromise = editMode
      ? citaService.update(selectedCita.id, payload)
      : citaService.create(payload);

    savePromise
      .then(() => {
        setDialogVisible(false);
        toast.current.show({
          severity: "success",
          summary: "Éxito",
          detail: "Cita guardada",
          life: 3000,
        });
        loadCitas();
      })
      .catch(() => {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo guardar la cita",
          life: 3000,
        });
      })
      .finally(() => {
        setSaving(false);
      });
  };

  const removeCita = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta cita?")) {
      citaService
        .delete(id)
        .then(() => {
          toast.current.show({
            severity: "success",
            summary: "Éxito",
            detail: "Cita eliminada",
            life: 3000,
          });
          loadCitas();
        })
        .catch(() => {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "No se pudo eliminar la cita",
            life: 3000,
          });
        });
    }
  };

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <h2>Citas</h2>
      <Button
        label="Nueva Cita"
        icon="pi pi-plus"
        onClick={openNew}
        className="mb-3"
        disabled={saving}
      />
      <DataTable value={citas} loading={loading} paginator rows={5} dataKey="id">
        <Column field="id" header="ID" sortable />
        <Column field="cliente.nombre" header="Cliente" sortable />
        <Column field="servicio.nombre" header="Servicio" sortable />
        <Column field="fechaHora" header="Fecha" sortable />
        <Column field="estado" header="Estado" sortable />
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
                onClick={() => editCita(rowData)}
              />
              <Button
                icon="pi pi-trash"
                rounded
                outlined
                severity="danger"
                disabled={saving}
                onClick={() => removeCita(rowData.id)}
              />
            </>
          )}
        />
      </DataTable>

      <Dialog
        visible={dialogVisible}
        header={editMode ? "Editar Cita" : "Nueva Cita"}
        onHide={() => setDialogVisible(false)}
        footer={
          <>
            <Button label="Cancelar" icon="pi pi-times" onClick={() => setDialogVisible(false)} disabled={saving} />
            <Button label="Guardar" icon="pi pi-check" onClick={saveCita} disabled={saving} />
          </>
        }
      >
        <div className="p-fluid">
          <label>Cliente</label>
          <Dropdown
            options={clientes}
            value={selectedCita?.clienteId}
            onChange={(e) => setSelectedCita({ ...selectedCita, clienteId: e.value })}
            placeholder="Seleccione un cliente"
            disabled={saving}
          />

          <label>Servicio</label>
          <Dropdown
            options={servicios}
            value={selectedCita?.servicioId}
            onChange={(e) => setSelectedCita({ ...selectedCita, servicioId: e.value })}
            placeholder="Seleccione un servicio"
            disabled={saving}
          />

          <label>Fecha</label>
          <Calendar
            value={selectedCita?.fechaHora ? new Date(selectedCita.fechaHora) : null}
            onChange={(e) =>
              setSelectedCita({ ...selectedCita, fechaHora: e.value.toISOString() })
            }
            showTime
            disabled={saving}
          />

          <label>Estado</label>
          <Dropdown
            options={estadoOptions}
            value={selectedCita?.estado}
            onChange={(e) => setSelectedCita({ ...selectedCita, estado: e.value })}
            disabled={saving}
          />
        </div>
      </Dialog>
    </div>
  );
}
