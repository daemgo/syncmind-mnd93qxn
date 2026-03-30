"use client";

import { useState } from "react";
import Link from "next/link";
import { customers, salespersons } from "@/lib/mock/data";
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

export default function CustomersPage() {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [salespersonFilter, setSalespersonFilter] = useState("all");

  const filteredCustomers = customers.filter((c) => {
    const matchKeyword =
      keyword === "" ||
      c.name.includes(keyword) ||
      c.contactName.includes(keyword);
    const matchStatus =
      statusFilter === "all" || c.status === statusFilter;
    const matchIndustry =
      industryFilter === "all" || c.industry === industryFilter;
    const matchSalesperson =
      salespersonFilter === "all" || c.salesperson === salespersonFilter;
    return matchKeyword && matchStatus && matchIndustry && matchSalesperson;
  });

  const getStatusVariant = (status: string) => {
    const color = getDictColor("customerStatus", status);
    switch (color) {
      case "blue":
        return "default";
      case "yellow":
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
          <h1 className="text-2xl font-semibold">客户列表</h1>
          <p className="text-sm text-muted-foreground">管理所有客户信息</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          新建客户
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <Input
              placeholder="搜索客户名称或联系人..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="客户状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="潜在客户">潜在客户</SelectItem>
                <SelectItem value="意向客户">意向客户</SelectItem>
                <SelectItem value="成交客户">成交客户</SelectItem>
                <SelectItem value="已流失">已流失</SelectItem>
              </SelectContent>
            </Select>
            <Select value={industryFilter} onValueChange={setIndustryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="行业" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部行业</SelectItem>
                <SelectItem value="IT">IT</SelectItem>
                <SelectItem value="金融">金融</SelectItem>
                <SelectItem value="制造">制造</SelectItem>
                <SelectItem value="零售">零售</SelectItem>
                <SelectItem value="医疗">医疗</SelectItem>
                <SelectItem value="教育">教育</SelectItem>
                <SelectItem value="其他">其他</SelectItem>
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
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>客户名称</TableHead>
                <TableHead>行业</TableHead>
                <TableHead>规模</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>联系人</TableHead>
                <TableHead>负责销售</TableHead>
                <TableHead>创建时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">
                    <Link
                      href={`/customers/${customer.id}`}
                      className="hover:underline"
                    >
                      {customer.name}
                    </Link>
                  </TableCell>
                  <TableCell>{customer.industry}</TableCell>
                  <TableCell>{customer.scale}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(customer.status)}>
                      {customer.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{customer.contactName}</TableCell>
                  <TableCell>{customer.salespersonName}</TableCell>
                  <TableCell>
                    {new Date(customer.createdAt).toLocaleDateString("zh-CN")}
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
