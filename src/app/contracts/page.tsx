"use client";

import { useState } from "react";
import Link from "next/link";
import { contracts, customers, salespersons } from "@/lib/mock/data";
import { getDictColor } from "@/lib/dict";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

export default function ContractsPage() {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("all");
  const [salespersonFilter, setSalespersonFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");

  const filteredContracts = contracts.filter((c) => {
    const matchKeyword =
      keyword === "" ||
      c.name.includes(keyword) ||
      c.id.includes(keyword);
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    const matchCustomer =
      customerFilter === "all" || c.customer === customerFilter;
    const matchSalesperson =
      salespersonFilter === "all" || c.salesperson === salespersonFilter;
    const matchPayment =
      paymentFilter === "all" || c.paymentStatus === paymentFilter;
    return (
      matchKeyword &&
      matchStatus &&
      matchCustomer &&
      matchSalesperson &&
      matchPayment
    );
  });

  const getStatusVariant = (status: string) => {
    const color = getDictColor("contractStatus", status);
    switch (color) {
      case "green":
        return "default";
      case "blue":
        return "secondary";
      case "red":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">合同列表</h1>
          <p className="text-sm text-muted-foreground">管理所有销售合同</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          新建合同
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4">
            <Input
              placeholder="搜索合同名称或编号..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="合同状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="执行中">执行中</SelectItem>
                <SelectItem value="已完结">已完结</SelectItem>
              </SelectContent>
            </Select>
            <Select value={customerFilter} onValueChange={setCustomerFilter}>
              <SelectTrigger>
                <SelectValue placeholder="客户" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部客户</SelectItem>
                {customers.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={salespersonFilter}
              onValueChange={setSalespersonFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="负责销售" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部销售</SelectItem>
                {salespersons.map((sp) => (
                  <SelectItem key={sp.id} value={sp.id}>
                    {sp.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="回款状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部回款状态</SelectItem>
                <SelectItem value="未回款">未回款</SelectItem>
                <SelectItem value="部分回款">部分回款</SelectItem>
                <SelectItem value="已回款">已回款</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>合同编号</TableHead>
                <TableHead>合同名称</TableHead>
                <TableHead>客户</TableHead>
                <TableHead>负责销售</TableHead>
                <TableHead>合同状态</TableHead>
                <TableHead>合同金额</TableHead>
                <TableHead>签订日期</TableHead>
                <TableHead>回款状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredContracts.map((contract) => (
                <TableRow key={contract.id}>
                  <TableCell className="font-medium">
                    <Link
                      href={`/contracts/${contract.id}`}
                      className="hover:underline"
                    >
                      {contract.id}
                    </Link>
                  </TableCell>
                  <TableCell>{contract.name}</TableCell>
                  <TableCell>{contract.customerName}</TableCell>
                  <TableCell>{contract.salespersonName}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(contract.status)}>
                      {contract.status}
                    </Badge>
                  </TableCell>
                  <TableCell>¥{contract.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    {contract.signDate || "-"}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{contract.paymentStatus}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
