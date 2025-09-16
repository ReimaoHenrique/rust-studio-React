"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import FormDialog from "@/components/FormDialog"

export type DataShape = {
  id: number
  [key: string]: any
}

const handleEdit = (item: DataShape) => {
  console.log("Editing item (UI only):", item)
}

const handleDelete = (item: DataShape) => {
  console.log("Deleting item (UI only):", item.id)
}

const createActionCell = (
  tableName: string,
  formFields: string[]
): ColumnDef<DataShape> => ({
  id: "actions",
  cell: ({ row }) => {
    const item = row.original

    return (
      <AlertDialog>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <FormDialog
              trigger={<DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>}
              title={`Edit ${tableName.slice(0, -1)}`}
              description="Make changes to the item."
              initialData={item}
              fields={formFields}
              onSubmit={() => handleEdit(item)}
            />
            <AlertDialogTrigger asChild>
              <DropdownMenuItem className="text-red-600" onSelect={(e) => e.preventDefault()}>
                Delete
              </DropdownMenuItem>
            </AlertDialogTrigger>
          </DropdownMenuContent>
        </DropdownMenu>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will not permanently delete the data from any servers, as this is a UI-only demo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => handleDelete(item)}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
  },
})

const getFormFields = (columns: ColumnDef<DataShape>[]): string[] => {
  return columns
    .map(col => (col as any).accessorKey)
    .filter(key => key && key !== 'id');
}

const usersFormFields = getFormFields( [
  { accessorKey: "name" },
  { accessorKey: "email" },
  { accessorKey: "role" },
]);
export const userColumns: ColumnDef<DataShape>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
  createActionCell("users", usersFormFields),
]

const adminFormFields = getFormFields([
  { accessorKey: "name" },
  { accessorKey: "email" },
  { accessorKey: "role" },
  { accessorKey: "permissions" },
]);
export const adminColumns: ColumnDef<DataShape>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "permissions", header: "Permissions" },
  createActionCell("admin", adminFormFields),
]

const userTableFormFields = getFormFields([
  { accessorKey: "name" },
  { accessorKey: "email" },
  { accessorKey: "role" },
  { accessorKey: "status" },
]);
export const userTableColumns: ColumnDef<DataShape>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "status", header: "Status" },
  createActionCell("user", userTableFormFields),
]

const postsFormFields = getFormFields([
  { accessorKey: "title" },
  { accessorKey: "author" },
  { accessorKey: "likes" },
]);
export const postColumns: ColumnDef<DataShape>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "author", header: "Author" },
  { accessorKey: "likes", header: "Likes" },
  createActionCell("posts", postsFormFields),
]

const productsFormFields = getFormFields([
  { accessorKey: "name" },
  { accessorKey: "price" },
  { accessorKey: "inStock" },
]);
export const productColumns: ColumnDef<DataShape>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "price", header: "Price" },
  { accessorKey: "inStock", header: "In Stock" },
  createActionCell("products", productsFormFields),
]

export const getColumnsForTable = (tableName: string): ColumnDef<DataShape>[] => {
  switch (tableName) {
    case 'users':
      return userColumns;
    case 'admin':
      return adminColumns;
    case 'user':
      return userTableColumns;
    case 'posts':
      return postColumns;
    case 'products':
      return productColumns;
    default:
      return [];
  }
}
