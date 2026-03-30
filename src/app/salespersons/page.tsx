"use client";

import { useState } from "react";
import Link from "next/link";
import { salespersons } from "@/lib/mock/data";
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

export default function SalespersonsPage() {
  const [keyword, setKeyword] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredSalespersons = salespersons.filter((sp) => {
    const matchKeyword =
      keyword === "" ||
      sp.name.includes(keyword) ||
      sp.employeeNo.includes(keyword);
    const matchDepartment =
      departmentFilter === "all" || sp.department === departmentFilter;
    const matchStatus = statusFilter === "all" || sp.status === statusFilter;
    return matchKeyword && matchDepartment && matchStatus;
  });

  const departments = [...new Set(salespersons.map((sp) => sp.department))];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "在职":
        return "default";
      case "休假":
        return "secondary";
      case "离职":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">销售人员</h1>
          <p className="text-sm text-muted-foreground">管理销售团队成员</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          添加销售
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <Input
              placeholder="搜索姓名或工号..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="部门" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部部门</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="在职">在职</SelectItem>
                <SelectItem value="离职">离职</SelectItem>
                <SelectItem value="休假">休假</SelectItem>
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
                <TableHead>工号</TableHead>
                <TableHead>姓名</TableHead>
                <TableHead>部门</TableHead>
                <TableHead>职位</TableHead>
                <TableHead>电话</TableHead>
                <TableHead>邮箱</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSalespersons.map((sp) => (
                <TableRow key={sp.id}>
                  <TableCell className="font-medium">
                    <Link href={`/salespersons/${sp.id}`} className="hover:underline">
                      {sp.employeeNo}
                    </Link>
                  </TableCell>
                  <TableCell>{sp.name}</TableCell>
                  <TableCell>{sp.department}</TableCell>
                  <TableCell>{sp.position}</TableCell>
                  <TableCell>{sp.phone}</TableCell>
                  <TableCell>{sp.email}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(sp.status)}>
                      {sp.status}
                    </Badge>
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
