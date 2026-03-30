"use client";

/**
 * 维护计划表格组件
 */
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { MaintenancePlan, getMaintenanceStatusVariant } from "@/types/maintenance";

interface MaintenanceTableProps {
  plans: MaintenancePlan[];
}

export function MaintenanceTable({ plans }: MaintenanceTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[120px]">计划编码</TableHead>
          <TableHead>计划名称</TableHead>
          <TableHead>关联设备</TableHead>
          <TableHead>维护类型</TableHead>
          <TableHead>触发方式</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>计划开始</TableHead>
          <TableHead className="w-[50px]" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {plans.map((plan) => (
          <TableRow key={plan.id} className="cursor-pointer hover:bg-muted/50">
            <TableCell className="font-mono text-sm font-medium">{plan.code}</TableCell>
            <TableCell className="max-w-[200px] truncate">{plan.name}</TableCell>
            <TableCell className="text-muted-foreground">{plan.equipment.name}</TableCell>
            <TableCell>
              <Badge variant="outline">{plan.maintenanceType}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{plan.triggerType}</TableCell>
            <TableCell>
              <Badge variant={getMaintenanceStatusVariant(plan.status)}>
                {plan.status}
              </Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">
              {plan.planStartDate || "-"}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/maintenance/${plan.id}`}>查看详情</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={`/maintenance/${plan.id}?edit=true`}>编辑</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
