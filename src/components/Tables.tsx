import { useEffect, useState } from "react";
import type { Artwork } from "../types/data";
import { fetchData } from "../services/api";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";

const Table = () => {
  const [data, setData] = useState<Artwork[]>([]);
  const [totalData, setTotaldata] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const rows = 12;
  const [loading, setLoading] = useState<boolean>(false);

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [deselectedIds, setDeselectedIds] = useState<Set<number>>(new Set());

  const [bulkCount, setBulkCount] = useState<number | null>(null);
  const [bulkInput, setBulkInput] = useState<number | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchData(page)
      .then((res) => {
        setData(res.data);
        setTotaldata(res.pagination.total);
      })
      .finally(() => setLoading(false));
  }, [page]);

  const pageSelection = data.filter((_, index) => {
    const globalIndex = (page - 1) * rows + index;

    if (bulkCount !== null) {
      return globalIndex < bulkCount && !deselectedIds.has(data[index].id);
    }

    return (
      selectedIds.has(data[index].id) && !deselectedIds.has(data[index].id)
    );
  });

  const onSelectionChange = (e: any) => {
    const nextSelected = new Set(selectedIds);
    const nextDeselected = new Set(deselectedIds);

    const pageIds = data.map((a) => a.id);
    const selectedPageIds = e.value.map((a: Artwork) => a.id);

    pageIds.forEach((id, index) => {
      const globalIndex = (page - 1) * rows + index;

      if (bulkCount !== null && globalIndex < bulkCount) {
        // bulk mode
        if (!selectedPageIds.includes(id)) {
          nextDeselected.add(id);
        } else {
          nextDeselected.delete(id);
        }
      } else {
        // normal mode
        if (selectedPageIds.includes(id)) {
          nextSelected.add(id);
          nextDeselected.delete(id);
        } else if (selectedIds.has(id)) {
          nextDeselected.add(id);
        }
      }
    });

    setSelectedIds(nextSelected);
    setDeselectedIds(nextDeselected);
  };

  const handleBulkSelect = (value: number | null) => {
    if (!value || value <= 0 || value > totalData) return;

    setBulkCount(value);
    setSelectedIds(new Set());
    setDeselectedIds(new Set());
  };

  return (
    <Card
      title="Internship Project"
      subTitle="Done by anojpradhan "
      style={{ margin: "2rem" }}
    >
      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem" }}>
        <InputNumber
          placeholder="Select N rows"
          min={1}
          max={totalData}
          value={bulkInput}
          onValueChange={(e) => setBulkInput(e.value ?? null)}
        />
        <Button
          label="Select"
          onClick={() => handleBulkSelect(bulkInput)}
          disabled={!bulkInput || bulkInput <= 0}
        />
      </div>

      <DataTable
        value={data}
        lazy
        loading={loading}
        paginator
        stripedRows
        showGridlines
        rows={rows}
        totalRecords={totalData}
        first={(page - 1) * rows}
        onPage={(e) => setPage((e.page ?? 0) + 1)}
        selection={pageSelection}
        onSelectionChange={onSelectionChange}
        dataKey="id"
        selectionMode="checkbox"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column field="title" header="Title" />
        <Column field="artist_display" header="Artist" />
        <Column field="place_of_origin" header="Origin" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start" />
        <Column field="date_end" header="End" />
      </DataTable>
    </Card>
  );
};

export default Table;
