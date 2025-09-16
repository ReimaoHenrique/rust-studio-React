import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Edit } from "lucide-react";

export type TableData = Record<string, any>;

interface DynamicTableProps {
  data: TableData[];
  tableName: string;
}

export default function DynamicTable({ data, tableName }: DynamicTableProps) {
  const [tableData, setTableData] = useState<TableData[]>(data);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<TableData>({});

  // Atualiza tableData quando data mudar
  useEffect(() => {
    setTableData(data);
  }, [data]);

  // Debug: vamos ver o que está chegando
  console.log('DynamicTable - tableName:', tableName);
  console.log('DynamicTable - data:', data);
  console.log('DynamicTable - tableData:', tableData);

  if (!tableData.length) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Nenhum dado encontrado para a tabela "{tableName}"</p>
        <p className="text-xs text-gray-400 mt-2">Debug: data = {JSON.stringify(data)}</p>
      </div>
    );
  }

  // Pega as colunas do primeiro item
  const columns = Object.keys(tableData[0]);

  const handleEdit = (item: TableData) => {
    setEditingId(item.id || item.uuid || Object.values(item)[0]);
    setEditForm({ ...item });
  };

  const handleSave = () => {
    setTableData(prev => 
      prev.map(item => {
        const itemId = item.id || item.uuid || Object.values(item)[0];
        return itemId === editingId ? editForm : item;
      })
    );
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (item: TableData) => {
    const itemId = item.id || item.uuid || Object.values(item)[0];
    setTableData(prev => prev.filter(i => {
      const currentId = i.id || i.uuid || Object.values(i)[0];
      return currentId !== itemId;
    }));
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const formatHeader = (key: string) => {
    return key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
  };

  const formatValue = (value: any) => {
    if (typeof value === 'boolean') return value ? 'Sim' : 'Não';
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
  };

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                {columns.map((column) => (
                  <th
                    key={column}
                    className="h-12 px-4 text-left align-middle font-medium text-muted-foreground"
                  >
                    {formatHeader(column)}
                  </th>
                ))}
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-24">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((item, index) => {
                const itemId = item.id || item.uuid || Object.values(item)[0];
                const isEditing = editingId === itemId;

                return (
                  <tr key={itemId || index} className="border-b hover:bg-muted/50">
                    {columns.map((column) => (
                      <td key={column} className="p-4 align-middle">
                        {isEditing ? (
                          <Input
                            value={editForm[column] || ''}
                            onChange={(e) => 
                              setEditForm(prev => ({ ...prev, [column]: e.target.value }))
                            }
                            className="h-8"
                          />
                        ) : (
                          <span className="text-sm">{formatValue(item[column])}</span>
                        )}
                      </td>
                    ))}
                    <td className="p-4 align-middle">
                      <div className="flex items-center gap-2">
                        {isEditing ? (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleSave}
                              className="h-8 px-2"
                            >
                              Salvar
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleCancel}
                              className="h-8 px-2"
                            >
                              Cancelar
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(item)}
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(item)}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-4 text-sm text-muted-foreground">
        Total: {tableData.length} {tableData.length === 1 ? 'item' : 'itens'}
      </div>
    </div>
  );
}
