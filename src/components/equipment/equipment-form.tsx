"use client";

import { Equipment, EquipmentFormData } from "@/types/equipment";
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
import { equipmentStatusOptions, equipmentTypeOptions } from "@/mock/equipment";

interface EquipmentFormProps {
  initialData?: Equipment;
  onSubmit?: (data: EquipmentFormData) => void;
}

export function EquipmentForm({ initialData, onSubmit }: EquipmentFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: EquipmentFormData = {
      code: formData.get("code") as string,
      name: formData.get("name") as string,
      type: formData.get("type") as EquipmentFormData["type"],
      model: formData.get("model") as string,
      manufacturer: formData.get("manufacturer") as string,
      manufactureDate: formData.get("manufactureDate") as string,
      location: formData.get("location") as string,
      productionLine: formData.get("productionLine") as string,
      siemensModel: formData.get("siemensModel") as string,
      status: (formData.get("status") as EquipmentFormData["status"]) || "备用",
      purchaseDate: formData.get("purchaseDate") as string,
      startupDate: formData.get("startupDate") as string,
      designedCapacity: Number(formData.get("designedCapacity")) || 0,
      totalRunHours: Number(formData.get("totalRunHours")) || 0,
      maintenanceOwner: formData.get("maintenanceOwner") as string,
      specs: {},
      remark: formData.get("remark") as string,
    };
    onSubmit?.(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="code">
            设备编码 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="code"
            name="code"
            required
            placeholder="如 CJ-001"
            defaultValue={initialData?.code}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">
            设备名称 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="设备名称"
            defaultValue={initialData?.name}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">
            设备类型 <span className="text-destructive">*</span>
          </Label>
          <Select
            name="type"
            required
            defaultValue={initialData?.type || ""}
          >
            <SelectTrigger>
              <SelectValue placeholder="选择设备类型" />
            </SelectTrigger>
            <SelectContent>
              {equipmentTypeOptions.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="model">规格型号</Label>
          <Input
            id="model"
            name="model"
            placeholder="如 YK5832"
            defaultValue={initialData?.model}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="manufacturer">制造商</Label>
          <Input
            id="manufacturer"
            name="manufacturer"
            placeholder="制造商名称"
            defaultValue={initialData?.manufacturer}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="manufactureDate">出厂日期</Label>
          <Input
            id="manufactureDate"
            name="manufactureDate"
            type="date"
            defaultValue={initialData?.manufactureDate}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">安装位置</Label>
          <Input
            id="location"
            name="location"
            placeholder="如 一车间-A线"
            defaultValue={initialData?.location}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="productionLine">关联产线</Label>
          <Input
            id="productionLine"
            name="productionLine"
            placeholder="产线名称"
            defaultValue={initialData?.productionLine}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="siemensModel">西门子系统型号</Label>
          <Input
            id="siemensModel"
            name="siemensModel"
            placeholder="如 SINUMERIK 840D"
            defaultValue={initialData?.siemensModel}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">设备状态</Label>
          <Select
            name="status"
            defaultValue={initialData?.status || "备用"}
          >
            <SelectTrigger>
              <SelectValue placeholder="选择状态" />
            </SelectTrigger>
            <SelectContent>
              {equipmentStatusOptions.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="purchaseDate">购置日期</Label>
          <Input
            id="purchaseDate"
            name="purchaseDate"
            type="date"
            defaultValue={initialData?.purchaseDate}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="startupDate">投入运行日期</Label>
          <Input
            id="startupDate"
            name="startupDate"
            type="date"
            defaultValue={initialData?.startupDate}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="designedCapacity">设计产能</Label>
          <Input
            id="designedCapacity"
            name="designedCapacity"
            type="number"
            placeholder="件数/小时"
            defaultValue={initialData?.designedCapacity}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalRunHours">累计运行时间</Label>
          <Input
            id="totalRunHours"
            name="totalRunHours"
            type="number"
            placeholder="小时"
            defaultValue={initialData?.totalRunHours}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="maintenanceOwner">维护责任人</Label>
          <Input
            id="maintenanceOwner"
            name="maintenanceOwner"
            placeholder="责任人姓名"
            defaultValue={initialData?.maintenanceOwner}
          />
        </div>

        <div className="space-y-2 col-span-2">
          <Label htmlFor="remark">备注</Label>
          <Textarea
            id="remark"
            name="remark"
            placeholder="其他说明..."
            rows={3}
            defaultValue={initialData?.remark}
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button type="button" variant="outline">
          取消
        </Button>
        <Button type="submit">保存</Button>
      </div>
    </form>
  );
}
