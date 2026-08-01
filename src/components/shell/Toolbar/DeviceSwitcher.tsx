
import { useState, type SetStateAction } from "react";
import { Devices } from "../../../config/device";


const DeviceSwitcher = () => {
  const [activeDevice,setActiveDevice]= useState("desktop")

  const handleDeviceChange = (id: SetStateAction<string>) =>{
    setActiveDevice(id)
  }
  return (
    <div className="flex items-center gap-1 rounded-lg bg-background p-1">
      {Devices.map((device) => {
        const Icon = device.icon;
        const isActive = activeDevice === device.id;

        return (
          <button
            key={device.id}
            aria-label={device.label}
            title={device.label}
            onClick={() => handleDeviceChange(device.id)}
            className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-150 cursor-pointer ${
              isActive
                ? "bg-card text-foreground"
                : "text-muted-foreground hover:bg-card hover:text-foreground"
            }`}
          >
            <Icon className="h-4.5 w-4.5" />
          </button>
        );
      })}
    </div>
  );
};

export default DeviceSwitcher;