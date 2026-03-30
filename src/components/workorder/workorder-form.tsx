"use client";

import { useState } from "react";
import { WorkOrder, OrderType, FaultType, Priority, WorkOrderStatus } from "@/types/workorder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface WorkOrderFormProps {
  initialData?: Partial<WorkOrder>;
  onSubmit: (data: Partial<WorkOrder>) => void;
  onCancel: () => void;
}

export function WorkOrderForm({ initialData, onSubmit, onCancel }: WorkOrderFormProps) {
  const [formData, setFormData] = useState<Partial<WorkOrder>>(initialData || {});

  const handleChange = (field: keyof WorkOrder, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="code">
            工单编号 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="code"
            value={formData.code || ""}
            onChange={(e) => handleChange("code", e.target.value)}
            placeholder="WO-YYYYMMDD-XXX"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="orderType">
            工单类型 <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.orderType}
            onValueChange={(value) => handleChange("orderType", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="选择工单类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="故障报修">故障报修</SelectItem>
              <SelectItem value="预防性维护">预防性维护</SelectItem>
              <SelectItem value="点检工单">点检工单</SelectItem>
              <SelectItem value="其他">其他</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="equipment">
            关联设备 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="equipment"
            value={formData.equipment?.name || ""}
            onChange={(e) =>
              handleChange("equipment", e.target.value as unknown as keyof WorkOrder)
            }
            placeholder="选择设备"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="faultType">故障类型</Label>
          <Select
            value={formData.faultType}
            onValueChange={(value) => handleChange("faultType", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="选择故障类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="机械故障">机械故障</SelectItem>
              <SelectItem value="电气故障">电气故障</SelectItem>
              <SelectItem value="液压故障">液压故障</SelectItem>
              <SelectItem value="软件故障">软件故障</SelectItem>
              <SelectItem value="其他">其他</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="faultLocation">故障位置</Label>
          <Input
            id="faultLocation"
            value={formData.faultLocation || ""}
            onChange={(e) => handleChange("faultLocation", e.target.value)}
            placeholder="输入故障位置"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="priority">
            优先级 <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.priority}
            onValueChange={(value) => handleChange("priority", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="选择优先级" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="紧急">紧急</SelectItem>
              <SelectItem value="高">高</SelectItem>
              <SelectItem value="中">中</SelectItem>
              <SelectItem value="低">低</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reporter">报修人</Label>
          <Input
            id="reporter"
            value={formData.reporter?.name || ""}
            onChange={(e) =>
              handleChange("reporter", e.target.value as unknown as keyof WorkOrder)
            }
            placeholder="输入报修人"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="reportTime">报修时间</Label>
          <Input
            id="reportTime"
            type="datetime-local"
            value={formData.reportTime || ""}
            onChange={(e) => handleChange("reportTime", e.target.value)}
          />
        </div>

        <div className="col-span-2 space-y-2">
          <Label htmlFor="faultDescription">
            故障描述 <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="faultDescription"
            value={formData.faultDescription || ""}
            onChange={(e) => handleChange("faultDescription", e.target.value)}
            placeholder="详细描述故障现象"
            rows={3}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="assignee">维修人</Label>
          <Input
            id="assignee"
            value={formData.assignee?.map((u) => u.name).join(", ") || ""}
            onChange={(e) => handleChange("assignee", e.target.value as unknown as keyof WorkOrder)}
            placeholder="输入维修人"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="actualHours">实际工时</Label>
          <Input
            id="actualHours"
            type="number"
            step="0.1"
            value={formData.actualHours || ""}
            onChange={(e) => handleChange("actualHours", e.target.value)}
            placeholder="小时"
          />
        </div>

        <div className="col-span-2 space-y-2">
          <Label htmlFor="rootCause">故障原因</Label>
          <Textarea
            id="rootCause"
            value={formData.rootCause || ""}
            onChange={(e) => handleChange("rootCause", e.target.value)}
            placeholder="分析故障根本原因"
            rows={2}
          />
        </div>

        <div className="col-span-2 space-y-2">
          <Label htmlFor="solution">处理措施</Label>
          <Textarea
            id="solution"
            value={formData.solution || ""}
            onChange={(e) => handleChange("solution", e.target.value)}
            placeholder="描述维修处理措施"
            rows={2}
          />
        </div>

        <div className="col-span-2 space-y-2">
          <Label htmlFor="remark">备注</Label>
          <Textarea
            id="remark"
            value={formData.remark || ""}
            onChange={(e) => handleChange("remark", e.target.value)}
            placeholder="其他备注信息"
            rows={2}
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          取消
        </Button>
        <Button type="submit">保存</Button>
      </div>
    </form>
  );
}
