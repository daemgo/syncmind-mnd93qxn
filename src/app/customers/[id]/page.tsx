"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { customers, opportunities, contracts, followups, salespersons } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft } from "lucide-react";

export default function CustomerDetailPage() {
  const params = useParams();
  const customer = customers.find((c) => c.id === params.id);

  if (!customer) {
    return (
      <div className="p-6">
        <p>客户不存在</p>
      </div>
    );
  }

  const customerOpportunities = opportunities.filter(
    (o) => o.customer === customer.id
  );
  const customerContracts = contracts.filter((c) => c.customer === customer.id);
  const customerFollowups = followups.filter((f) => f.customer === customer.id);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "活跃":
        return "default";
      case "沉默":
        return "secondary";
      case "流失":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getOpportunityStatusVariant = (status: string) => {
    switch (status) {
      case "成交":
        return "default";
      case "谈判":
        return "secondary";
      case "失败":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/customers">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold">{customer.name}</h1>
          <p className="text-sm text-muted-foreground">客户详情</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">客户名称</p>
                <p className="font-medium">{customer.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">行业</p>
                <p className="font-medium">{customer.industry}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">企业规模</p>
                <p className="font-medium">{customer.scale}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">客户状态</p>
                <Badge variant={getStatusVariant(customer.status)}>
                  {customer.status}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">联系方式</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">联系人</p>
                <p className="font-medium">{customer.contactName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">联系电话</p>
                <p className="font-medium">{customer.contactPhone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">邮箱</p>
                <p className="font-medium">{customer.contactEmail}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">地址</p>
                <p className="font-medium">{customer.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">负责销售</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-sm text-muted-foreground">负责人员</p>
              <p className="font-medium">{customer.salespersonName}</p>
            </div>
            {salespersons.find((s) => s.id === customer.salesperson) && (
              <div className="ml-8">
                <p className="text-sm text-muted-foreground">部门</p>
                <p className="font-medium">
                  {salespersons.find((s) => s.id === customer.salesperson)
                    ?.department}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="opportunities">
        <TabsList>
          <TabsTrigger value="opportunities">
            销售机会 ({customerOpportunities.length})
          </TabsTrigger>
          <TabsTrigger value="contracts">
            合同 ({customerContracts.length})
          </TabsTrigger>
          <TabsTrigger value="followups">
            跟进记录 ({customerFollowups.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="opportunities" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>机会名称</TableHead>
                    <TableHead>负责销售</TableHead>
                    <TableHead>销售阶段</TableHead>
                    <TableHead>预计金额</TableHead>
                    <TableHead>预计成交日期</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerOpportunities.map((opp) => (
                    <TableRow key={opp.id}>
                      <TableCell className="font-medium">{opp.name}</TableCell>
                      <TableCell>{opp.salespersonName}</TableCell>
                      <TableCell>
                        <Badge variant={getOpportunityStatusVariant(opp.status)}>
                          {opp.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        ¥{opp.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>{opp.expectedCloseDate}</TableCell>
                    </TableRow>
                  ))}
                  {customerOpportunities.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        暂无销售机会
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>合同编号</TableHead>
                    <TableHead>合同名称</TableHead>
                    <TableHead>合同状态</TableHead>
                    <TableHead>合同金额</TableHead>
                    <TableHead>回款状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell className="font-medium">{contract.id}</TableCell>
                      <TableCell>{contract.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{contract.status}</Badge>
                      </TableCell>
                      <TableCell>
                        ¥{contract.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{contract.paymentStatus}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {customerContracts.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        暂无合同
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="followups" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>跟进方式</TableHead>
                    <TableHead>跟进人</TableHead>
                    <TableHead>跟进内容</TableHead>
                    <TableHead>跟进时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerFollowups.map((followup) => (
                    <TableRow key={followup.id}>
                      <TableCell>
                        <Badge variant="outline">{followup.type}</Badge>
                      </TableCell>
                      <TableCell>{followup.salespersonName}</TableCell>
                      <TableCell className="max-w-md truncate">
                        {followup.content}
                      </TableCell>
                      <TableCell>
                        {new Date(followup.createdAt).toLocaleDateString(
                          "zh-CN"
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  {customerFollowups.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        暂无跟进记录
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
