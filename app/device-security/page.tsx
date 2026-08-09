"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Smartphone,
  Laptop,
  Monitor,
  Check,
  X,
  ShieldCheck,
  AlertTriangle,
  RefreshCcw,
  Lock,
  Wifi,
  Settings2,
} from "lucide-react";

interface Device {
  id: string;
  name: string;
  type: "WINDOWS" | "ANDROID" | "IOS" | "MAC";
  completionPercent: number;
  items: Array<{
    name: string;
    enabled: boolean;
    description: string;
    critical: boolean;
  }>;
}

const initialDevices: Device[] = [
  {
    id: "windows",
    name: "Windows PC",
    type: "WINDOWS",
    completionPercent: 83,
    items: [
      { name: "BitLocker", enabled: true, description: "Full disk encryption enabled", critical: true },
      { name: "Windows Update", enabled: true, description: "Latest security patches installed", critical: true },
      { name: "Firewall", enabled: true, description: "Windows Defender Firewall active", critical: true },
      { name: "Antivirus", enabled: true, description: "Real-time protection enabled", critical: true },
      { name: "Secure Boot", enabled: true, description: "Secure Boot is enabled", critical: false },
      { name: "Screen Lock", enabled: false, description: "Auto-lock after inactivity", critical: false },
    ],
  },
  {
    id: "android",
    name: "Android Phone",
    type: "ANDROID",
    completionPercent: 67,
    items: [
      { name: "Play Protect", enabled: true, description: "Google Play Protect is active", critical: true },
      { name: "Encryption", enabled: true, description: "Device encryption enabled", critical: true },
      { name: "App Permissions", enabled: false, description: "Review app permissions", critical: false },
      { name: "Unknown Sources", enabled: true, description: "Sideloading blocked", critical: true },
      { name: "Screen Lock", enabled: true, description: "PIN/Fingerprint lock enabled", critical: false },
      { name: "Backup Enabled", enabled: false, description: "Enable Google backup", critical: false },
    ],
  },
];

export default function DeviceSecurityPage() {
  const [devices, setDevices] = useState(initialDevices);
  const [selectedDevice, setSelectedDevice] = useState<string>("windows");

  const currentDevice = devices.find(d => d.id === selectedDevice) || devices[0];

  const toggleItem = (deviceId: string, itemName: string) => {
    setDevices(devices.map(device => {
      if (device.id === deviceId) {
        const newItems = device.items.map(item =>
          item.name === itemName ? { ...item, enabled: !item.enabled } : item
        );
        const completionPercent = Math.round(
          (newItems.filter(i => i.enabled).length / newItems.length) * 100
        );
        return { ...device, items: newItems, completionPercent };
      }
      return device;
    }));
  };

  const getSecurityLevel = (percent: number) => {
    if (percent >= 80) return { label: "Protected", color: "text-success" };
    if (percent >= 50) return { label: "Getting Better", color: "text-warning" };
    return { label: "At Risk", color: "text-danger" };
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Device Security</h1>
          <p className="text-muted-foreground">Secure your connected devices</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6">
            {devices.map((device) => (
              <Card
                key={device.id}
                className={`glass cursor-pointer transition-all ${
                  selectedDevice === device.id ? "border-primary/50" : "hover:border-white/20"
                }`}
                onClick={() => setSelectedDevice(device.id)}
              >
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {device.type === "WINDOWS" ? (
                        <Monitor className="h-5 w-5 text-primary" />
                      ) : device.type === "ANDROID" ? (
                        <Smartphone className="h-5 w-5 text-success" />
                      ) : (
                        <Laptop className="h-5 w-5 text-primary" />
                      )}
                      <h3 className="font-medium">{device.name}</h3>
                    </div>
                    <Badge variant="secondary">{device.type}</Badge>
                  </div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Security Score</span>
                    <span className={getSecurityLevel(device.completionPercent).color}>
                      {device.completionPercent}% · {getSecurityLevel(device.completionPercent).label}
                    </span>
                  </div>
                  <Progress value={device.completionPercent} />
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-success" />
                  {currentDevice.name} Security Checklist
                </CardTitle>
                <CardDescription>
                  Review and enable each security feature
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
                  <div className="text-3xl font-bold">{currentDevice.completionPercent}%</div>
                  <div className="flex-1">
                    <Progress value={currentDevice.completionPercent} />
                    <p className={`mt-1 text-sm ${getSecurityLevel(currentDevice.completionPercent).color}`}>
                      {getSecurityLevel(currentDevice.completionPercent).label}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {currentDevice.items.map((item) => (
                    <div key={item.name} className={`rounded-lg border p-4 ${
                      item.enabled
                        ? "border-success/20 bg-success/5"
                        : "border-warning/30 bg-warning/5"
                    }`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{item.name}</span>
                            {item.critical && !item.enabled && (
                              <Badge variant="danger">Critical</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <button
                          onClick={() => toggleItem(currentDevice.id, item.name)}
                          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                            item.enabled
                              ? "bg-success/20 text-success"
                              : "bg-warning/20 text-warning"
                          }`}
                          aria-label={`Toggle ${item.name}`}
                        >
                          {item.enabled ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}