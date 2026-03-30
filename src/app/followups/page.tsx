"use client";

import { useState } from "react";
import { followups, customers, salespersons } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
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

export default function FollowupsPage() {
  const [keyword, setKeyword] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [salespersonFilter, setSalespersonFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("all");

  const filteredFollowups = followups.filter((f) => {
    const matchKeyword =
      keyword === "" ||
      f.content.includes(keyword) ||
      f.customerName?.includes(keyword);
    const matchType = typeFilter === "all" || f.type === typeFilter;
    const matchSalesperson =
      salespersonFilter === "all" || f.salesperson === salespersonFilter;
    const matchCustomer =
      customerFilter === "all" || f.customer === customerFilter;
    return matchKeyword && matchType && matchSalesperson && matchCustomer;
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">跟进记录</h1>
        <p className="text-sm text-muted-foreground">查看所有客户跟进历史</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <Input
              placeholder="搜索跟进内容..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="跟进方式" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部方式</SelectItem>
                <SelectItem value="电话">电话</SelectItem>
                <SelectItem value="拜访">拜访</SelectItem>
                <SelectItem value="邮件">邮件</SelectItem>
                <SelectItem value="会议">会议</SelectItem>
                <SelectItem value="其他">其他</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={salespersonFilter}
              onValueChange={setSalespersonFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="跟进人" />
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
                <TableHead>客户</TableHead>
                <TableHead>销售机会</TableHead>
                <TableHead>跟进人</TableHead>
                <TableHead>跟进方式</TableHead>
                <TableHead>跟进内容</TableHead>
                <TableHead>跟进时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFollowups.map((followup) => (
                <TableRow key={followup.id}>
                  <TableCell className="font-medium">
                    {followup.customerName}
                  </TableCell>
                  <TableCell>{followup.opportunityName || "-"}</TableCell>
                  <TableCell>{followup.salespersonName}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{followup.type}</Badge>
                  </TableCell>
                  <TableCell className="max-w-md truncate">
                    {followup.content}
                  </TableCell>
                  <TableCell>
                    {new Date(followup.createdAt).toLocaleDateString("zh-CN")}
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
