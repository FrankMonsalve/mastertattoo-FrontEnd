import React, { useEffect, useState, useRef } from "react";
import { ClienteService } from "../services/ClienteService";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

export default function ClientesPage() {
  const clienteService = new ClienteService();
  const [clientes, setClientes] = useState([]);
  const toast = useRef(null);

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      const data = await clienteService.getAll();
      setClientes(data);
    } catch (error) {
      console.error(error);
      toast.current.show({ severity: "error", summary: "Error", detail: "No se pudo cargar la lista", life: 3000 });
    }
  };

  const handleEliminar = async (id) => {
    try {
      await clienteService.eliminar(id);
      toast.current.show({ severity: "success", summary: "Éxito", detail: "Cliente eliminado", life: 3000 });
      cargarClientes();
    } catch (error) {
      console.error(error);
      toast.current.show({ severity: "error", summary: "Error", detail: "No se pudo eliminar el cliente", life: 3000 });
    }
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <Button icon="pi pi-trash" className="p-button-danger" onClick={() => handleEliminar(rowData.id_cliente)} />
    );
  };

  return (
    <div>
      <Toast ref={toast} />
      <h1>Lista de Clientes</h1>
      <DataTable value={clientes} paginator rows={5} responsiveLayout="scroll" emptyMessage="No hay clientes registrados">
        <Column field="nombre" header="Nombre" />
        <Column field="email" header="Email" />
        <Column body={actionBodyTemplate} header="Acciones" style={{ width: "100px" }} />
      </DataTable>
    </div>
  );
}
