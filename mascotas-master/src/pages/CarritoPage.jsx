import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { useCarrito } from "../context/CarritoContext";

function CarritoPage() {
  const { carrito, removeFromCarrito, clearCarrito, total } = useCarrito();
  const toast = useRef(null);

  const eliminarServicio = (id) => {
    removeFromCarrito(id);
    toast.current.show({
      severity: "info",
      summary: "Eliminado",
      detail: "Servicio eliminado del carrito",
      life: 3000,
    });
  };

  const vaciarCarrito = () => {
    clearCarrito();
    toast.current.show({
      severity: "warn",
      summary: "Carrito vacío",
      detail: "Todos los servicios fueron eliminados",
      life: 3000,
    });
  };

  return (
    <div className="p-6 bg-dark min-h-screen font-primary text-light">
      <Toast ref={toast} />

      {/* 🔹 Título */}
      <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2 text-golden !text-golden">
        🛒 Carrito de Servicios
      </h2>

      {/* 🔹 Tabla de PrimeReact con estilos Tailwind */}
      
      <DataTable

        value={carrito}
        paginator
        rows={5}
        emptyMessage="No hay servicios en el carrito"
        dataKey="id"
        className="shadow-lg rounded-lg bg-white text-dark"
      >
        <Column field="id" header="ID" />
        <Column field="nombre" header="Nombre" />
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
            <Button
              icon="pi pi-trash"
              severity="danger"
              outlined
              className="hover:bg-red-600 hover:text-white transition-all"
              onClick={() => eliminarServicio(rowData.id)}
            />
          )}
        />
      </DataTable>

      {carrito.length > 0 && (
        <div className="mt-6 flex justify-between items-center">
          {/* 🔹 Total */}
          <h3 className="text-xl font-semibold text-golden">
            Total:{" "}
            {total.toLocaleString("es-CO", {
              style: "currency",
              currency: "COP",
            })}
          </h3>

          {/* 🔹 Botones */}
          <div className="flex gap-3">
            <Button
              label="Vaciar carrito"
              icon="pi pi-times"
              severity="warning"
              className="font-bold"
              onClick={vaciarCarrito}
            />
            <Button
              label="Confirmar cita"
              icon="pi pi-check"
              severity="success"
              className="font-bold"
              onClick={() =>
                toast.current.show({
                  severity: "success",
                  summary: "Cita confirmada",
                  detail: "Tu cita ha sido confirmada",
                  life: 3000,
                })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default CarritoPage;
