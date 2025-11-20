import React, { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import * as XLSX from "xlsx";

export default function TableComponent() {
  const initialData = Array.from({ length: 50 }).map((_, i) => ({
    id: i + 1,
    name: `Name ${i + 1}`,
    email: `user${i + 1}@mail.com`,
    age: 20 + (i % 10),
    address: `Address ${i + 1}`,
  }));

  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [sortConfig, filteredData]);

  const paginatedData = sortedData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(sortedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, "filtered_data.xlsx");
  };

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (formData) => {
    setData([...data, { id: data.length + 1, ...formData }]);
    reset();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>React Table Component</h2>

      <input
        style={{ padding: 8, width: "100%", marginBottom: 20 }}
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{ overflowX: "auto" }}>
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              {["id", "name", "email", "age", "address"].map((col) => (
                <th key={col} onClick={() => requestSort(col)} style={{ cursor: "pointer" }}>
                  {col.toUpperCase()} {sortConfig.key === col ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td><td>{row.name}</td><td>{row.email}</td><td>{row.age}</td><td>{row.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 20 }}>
        {Array.from({ length: Math.ceil(sortedData.length / 10) }).map((_, i) => (
          <button key={i} onClick={() => setPage(i + 1)} style={{ margin: 4 }}>
            {i + 1}
          </button>
        ))}
      </div>

      <button onClick={downloadExcel} style={{ marginTop: 20 }}>Download Excel</button>

      <h3 style={{ marginTop: 30 }}>Add New Record</h3>

      <form onSubmit={handleSubmit(onSubmit)} style={{ display: "grid", gap: 10, maxWidth: 300 }}>
        <input placeholder="Name" {...register("name", { required: true })} />
        {errors.name && <span style={{ color: "red" }}>Name required</span>}

        <input placeholder="Email" {...register("email", { required: true })} />
        {errors.email && <span style={{ color: "red" }}>Email required</span>}

        <input placeholder="Age" {...register("age", { required: true })} />
        {errors.age && <span style={{ color: "red" }}>Age required</span>}

        <input placeholder="Address" {...register("address", { required: true })} />
        {errors.address && <span style={{ color: "red" }}>Address required</span>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
