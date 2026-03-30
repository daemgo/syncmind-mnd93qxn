"use client";

import { useState } from "react";
import Link from "next/link";
import { opportunities, customers, salespersons } from "@/lib/mock/data";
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

export default function OpportunitiesPage() {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [salespersonFilter, setSalespersonFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("all");

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchKeyword =
      keyword === "" ||
      opp.name.includes(keyword) ||
      opp.customerName?.includes(keyword);
    const matchStatus =
      statusFilter === "all" || opp.status === statusFilter;
    const matchSalesperson =
      salespersonFilter === "all" || opp.salesperson === salespersonFilter;
    const matchCustomer =
      customerFilter === "all" || opp.customer === customerFilter;
    return matchKeyword && matchStatus && matchSalesperson && matchCustomer;
  });

  const getStatusVariant = (status: string) => {
    const color = getDictColor("opportunityStage", status);
    switch (color) {
      case "green":
        return "default";
      case "yellow":
        return "secondary";
      case "red":
        return "destructive";
      case "purple":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">销售机会</h1>
          <p className="text-sm text-muted-foreground">跟踪销售漏斗和商机</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          新建机会
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <Input
              placeholder="搜索机会名称..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="销售阶段" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部阶段</SelectItem>
                <SelectItem value="线索获取">线索获取</SelectItem>
                <SelectItem value="需求确认">需求确认</SelectItem>
                <SelectItem value="方案制定">方案制定</SelectItem>
                <SelectItem value="商务谈判">商务谈判</SelectItem>
                <SelectItem value="合同签订">合同签订</SelectItem>
                <SelectItem value="已成交">已成交</SelectItem>
                <SelectItem value="已失败">已失败</SelectItem>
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
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>机会名称</TableHead>
                <TableHead>客户</TableHead>
                <TableHead>负责销售</TableHead>
                <TableHead>销售阶段</TableHead>
                <TableHead>预计金额</TableHead>
                <TableHead>预计成交日期</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOpportunities.map((opp) => (
                <TableRow key={opp.id}>
                  <TableCell className="font-medium">
                    <Link
                      href={`/opportunities/${opp.id}`}
                      className="hover:underline"
                    >
                      {opp.name}
                    </Link>
                  </TableCell>
                  <TableCell>{opp.customerName}</TableCell>
                  <TableCell>{opp.salespersonName}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(opp.status)}>
                      {opp.status}
                    </Badge>
                  </TableCell>
                  <TableCell>¥{opp.amount.toLocaleString()}</TableCell>
                  <TableCell>{opp.expectedCloseDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
