import React from "react";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/react";

interface ProductSpecsProps {
  specifications: Record<string, string>;
}

export function ProductSpecs({ specifications }: ProductSpecsProps) {
  return (
    <Table 
      aria-label="Product specifications"
      removeWrapper
      className="border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm bg-black/20"
    >
      <TableHeader>
        <TableColumn className="text-gray-300 font-medium">SPECIFICATION</TableColumn>
        <TableColumn className="text-gray-300 font-medium">DETAIL</TableColumn>
      </TableHeader>
      <TableBody>
        {Object.entries(specifications).map(([key, value]) => (
          <TableRow key={key} className="border-b border-white/5">
            <TableCell className="font-medium text-gray-200">{key}</TableCell>
            <TableCell className="text-gray-400">{value}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}