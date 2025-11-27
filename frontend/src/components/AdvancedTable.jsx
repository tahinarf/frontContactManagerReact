import { useMemo } from "react";
import { useTable, useSortBy, usePagination, useGlobalFilter } from "react-table";



export default function AdvancedTable({ data, onEdit, onDelete }) {

  const columns = useMemo(() => [
    {
      Header: "Avatar",
      accessor: "avatar",
      Cell: ({ value }) => value
        ? <img src={`http://localhost/innov2/backContactManager/uploads/${value}`} width="40" height="40" className="rounded-circle" />
        : "-"

    },
    { Header: "Nom", accessor: "name" },
    { Header: "Email", accessor: "email" },
    { Header: "Téléphone", accessor: "phone" },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(row.original)}>Modifier</button>
          <button className="btn btn-danger btn-sm" onClick={() => onDelete(row.original.id)}>Supprimer</button>
        </>
      )
    }
  ], []);

  const table = useTable(
    { columns, data },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    state,
    setGlobalFilter
  } = table;

  return (
    <div>
      <input
        className="form-control mb-2"
        placeholder="Recherche..."
        value={state.globalFilter || ""}
        onChange={e => setGlobalFilter(e.target.value)}

      />

      <table {...getTableProps()} className="table table-bordered table-striped">
        <thead>
          {headerGroups.map(headerGroup => {
            const { key, ...rest } = headerGroup.getHeaderGroupProps();
            return (
              <tr key={key} {...rest}>
                {headerGroup.headers.map(column => {
                  const { key: colKey, ...colRest } = column.getHeaderProps(column.getSortByToggleProps());
                  return (
                    <th key={colKey} {...colRest}>
                      {column.render("Header")}
                      <span>{column.isSorted ? (column.isSortedDesc ? " ▼" : " ▲") : ""}</span>
                    </th>
                  );
                })}
              </tr>
            );
          })}
        </thead>

        <tbody {...getTableBodyProps()}>
          {page.map(row => {
            prepareRow(row);

            const { key, ...rest } = row.getRowProps();

            return (
              <tr key={key} {...rest}>
                {row.cells.map(cell => {
                  const { key: cellKey, ...cellRest } = cell.getCellProps();
                  return (
                    <td key={cellKey} {...cellRest}>
                      {cell.render("Cell")}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="d-flex justify-content-between">
        <button className="btn btn-secondary" onClick={previousPage} disabled={!canPreviousPage}>
          Précédent
        </button>
        <button className="btn btn-secondary" onClick={nextPage} disabled={!canNextPage}>
          Suivant
        </button>
      </div>
    </div>
  );
}
