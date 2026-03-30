"use client";

/**
 * 维护计划表单组件
 */
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MaintenancePlan } from "@/types/maintenance";

interface MaintenanceFormProps {
  initialData?: MaintenancePlan;
  onSubmit?: (data: MaintenanceFormData) => void;
}

export interface MaintenanceFormData {
  code: string;
  name: string;
  equipmentId: string;
  maintenanceType: string;
  triggerType: string;
  cycle: string;
  runHourThreshold: number | undefined;
  content: string;
  estimatedHours: number | undefined;
  owner: string;
  assignee: string;
  planStartDate: string;
  planEndDate: string;
  remark: string;
}

export function MaintenanceForm({ initialData, onSubmit }: MaintenanceFormProps) {
  const [formData, setFormData] = useState<MaintenanceFormData>({
    code: initialData?.code || "",
    name: initialData?.name || "",
    equipmentId: initialData?.equipment?.id || "",
    maintenanceType: initialData?.maintenanceType || "日常保养",
    triggerType: initialData?.triggerType || "时间触发",
    cycle: initialData?.cycle || "",
    runHourThreshold: initialData?.runHourThreshold,
    content: initialData?.content || "",
    estimatedHours: initialData?.estimatedHours,
    owner: initialData?.owner || "",
    assignee: initialData?.assignee || "",
    planStartDate: initialData?.planStartDate || "",
    planEndDate: initialData?.planEndDate || "",
    remark: initialData?.remark || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">计划编码 *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="如 MP-2024001"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">计划名称 *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="如 数控插齿机月度保养"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="equipment">关联设备 *</Label>
              <Select
                value={formData.equipmentId}
                onValueChange={(value) => setFormData({ ...formData, equipmentId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择设备" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EQ-001">数控插齿机 YSD-2000</SelectItem>
                  <SelectItem value="EQ-002">数控滚齿机 YSD-1500</SelectItem>
                  <SelectItem value="EQ-003">数控铣齿机 YSD-1200</SelectItem>
                  <SelectItem value="EQ-004">齿条加工设备 YSD-800</SelectItem>
                  <SelectItem value="EQ-005">刮齿机 YSD-600</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="maintenanceType">维护类型 *</Label>
              <Select
                value={formData.maintenanceType}
                onValueChange={(value) =>
                  setFormData({ ...formData, maintenanceType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="日常保养">日常保养</SelectItem>
                  <SelectItem value="定期检修">定期检修</SelectItem>
                  <SelectItem value="专项维护">专项维护</SelectItem>
                  <SelectItem value="季节性维护">季节性维护</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="triggerType">触发条件 *</Label>
              <Select
                value={formData.triggerType}
                onValueChange={(value) =>
                  setFormData({ ...formData, triggerType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择触发方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="时间触发">时间触发</SelectItem>
                  <SelectItem value="计量触发">计量触发</SelectItem>
                  <SelectItem value="混合触发">混合触发</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cycle">触发周期</Label>
              <Input
                id="cycle"
                value={formData.cycle}
                onChange={(e) => setFormData({ ...formData, cycle: e.target.value })}
                placeholder="如 每月一次、每季度一次"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="runHourThreshold">运行时间阈值（小时）</Label>
              <Input
                id="runHourThreshold"
                type="number"
                value={formData.runHourThreshold || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    runHourThreshold: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="如 2000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="estimatedHours">预计工时（小时）</Label>
              <Input
                id="estimatedHours"
                type="number"
                value={formData.estimatedHours || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    estimatedHours: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="如 4"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow mt-4">
        <CardHeader>
          <CardTitle>维护内容</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">维护内容 *</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="详细描述维护工作内容"
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="owner">维护负责人</Label>
              <Input
                id="owner"
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                placeholder="输入负责人姓名"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assignee">执行人</Label>
              <Input
                id="assignee"
                value={formData.assignee}
                onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                placeholder="输入执行人姓名"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow mt-4">
        <CardHeader>
          <CardTitle>计划时间</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="planStartDate">计划开始日期</Label>
              <Input
                id="planStartDate"
                type="date"
                value={formData.planStartDate}
                onChange={(e) =>
                  setFormData({ ...formData, planStartDate: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="planEndDate">计划结束日期</Label>
              <Input
                id="planEndDate"
                type="date"
                value={formData.planEndDate}
                onChange={(e) =>
                  setFormData({ ...formData, planEndDate: e.target.value })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow mt-4">
        <CardHeader>
          <CardTitle>备注</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="remark">备注说明</Label>
            <Textarea
              id="remark"
              value={formData.remark}
              onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
              placeholder="补充说明或其他信息"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-3 mt-6">
        <Button type="button" variant="outline">
          取消
        </Button>
        <Button type="submit">保存</Button>
      </div>
    </form>
  );
}
