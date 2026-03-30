"use client";

import Link from "next/link";
import {
  MoreHorizontal,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sparepart } from "@/types/spareparts";

interface SparepartsTableProps {
  spareparts: Sparepart[];
}

function stockStatusVariant(alert: boolean, currentStock: number, safeStock: number) {
  if (alert || currentStock < safeStock) {
    return "destructive" as const;
  }
  return "default" as const;
}

function stockStatusText(alert: boolean, currentStock: number, safeStock: number) {
  if (alert || currentStock < safeStock) {
    return "库存不足";
  }
  return "正常";
}

function categoryVariant(category: string) {
  switch (category) {
    case "机械配件":
      return "default" as const;
    case "电气元件":
      return "secondary" as const;
    case "液压元件":
      return "outline" as const;
    case "刀具":
      return "outline" as const;
    case "润滑油脂":
      return "outline" as const;
    default:
      return "outline" as const;
  }
}

export function SparepartsTable({ spareparts }: SparepartsTableProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium">
          备件列表
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            共 {spareparts.length} 条
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">备件编码</TableHead>
              <TableHead>备件名称</TableHead>
              <TableHead>规格型号</TableHead>
              <TableHead>分类</TableHead>
              <TableHead className="text-center">单位</TableHead>
              <TableHead className="text-right">当前库存</TableHead>
              <TableHead className="text-right">安全库存</TableHead>
              <TableHead>库存状态</TableHead>
              <TableHead className="w-[50px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {spareparts.map((sparepart) => (
              <TableRow
                key={sparepart.id}
                className="cursor-pointer hover:bg-muted/50"
              >
                <TableCell className="font-mono text-sm font-medium">
                  {sparepart.code}
                </TableCell>
                <TableCell className="max-w-[180px] truncate">
                  {sparepart.name}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {sparepart.model || "-"}
                </TableCell>
                <TableCell>
                  <Badge variant={categoryVariant(sparepart.category)}>
                    {sparepart.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">{sparepart.unit}</TableCell>
                <TableCell className="text-right font-medium">
                  {sparepart.currentStock}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {sparepart.safeStock}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={stockStatusVariant(
                      sparepart.alert,
                      sparepart.currentStock,
                      sparepart.safeStock
                    )}
                  >
                    {stockStatusText(
                      sparepart.alert,
                      sparepart.currentStock,
                      sparepart.safeStock
                    )}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/spareparts/${sparepart.id}`}>
                          查看详情
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/spareparts/${sparepart.id}?edit=true`}>
                          编辑
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
