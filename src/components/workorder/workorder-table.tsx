"use client";

import { WorkOrder, WORK_ORDER_STATUS_OPTIONS, PRIORITY_OPTIONS } from "@/types/workorder";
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
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

interface WorkOrderTableProps {
  workOrders: WorkOrder[];
}

function statusVariant(status: string) {
  switch (status) {
    case "已完成":
      return "default";
    case "执行中":
    case "已派工":
      return "secondary";
    case "待派工":
    case "待验收":
      return "outline";
    case "已取消":
      return "destructive";
    default:
      return "outline";
  }
}

function priorityVariant(priority: string) {
  switch (priority) {
    case "紧急":
      return "destructive";
    case "高":
      return "secondary";
    case "中":
      return "outline";
    case "低":
      return "secondary";
    default:
      return "outline";
  }
}

export function WorkOrderTable({ workOrders }: WorkOrderTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>工单编号</TableHead>
          <TableHead>工单类型</TableHead>
          <TableHead>关联设备</TableHead>
          <TableHead>故障类型</TableHead>
          <TableHead>故障位置</TableHead>
          <TableHead>优先级</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>报修时间</TableHead>
          <TableHead className="w-[50px]" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {workOrders.map((wo) => (
          <TableRow key={wo.id} className="cursor-pointer hover:bg-muted/50">
            <TableCell className="font-mono text-sm font-medium">
              <Link href={`/workorder/${wo.id}`} className="hover:text-primary">
                {wo.code}
              </Link>
            </TableCell>
            <TableCell>{wo.orderType}</TableCell>
            <TableCell>
              <div className="max-w-[180px]">
                <div className="font-medium truncate">{wo.equipment.name}</div>
                <div className="text-xs text-muted-foreground truncate">
                  {wo.equipment.code}
                </div>
              </div>
            </TableCell>
            <TableCell>{wo.faultType}</TableCell>
            <TableCell>
              <span className="max-w-[100px] truncate block">{wo.faultLocation}</span>
            </TableCell>
            <TableCell>
              <Badge variant={priorityVariant(wo.priority)}>{wo.priority}</Badge>
            </TableCell>
            <TableCell>
              <Badge variant={statusVariant(wo.status)}>{wo.status}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">
              {wo.reportTime ? new Date(wo.reportTime).toLocaleString("zh-CN", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              }) : "-"}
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
                    <Link href={`/workorder/${wo.id}`}>查看详情</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={`/workorder/${wo.id}/edit`}>编辑</Link>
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
