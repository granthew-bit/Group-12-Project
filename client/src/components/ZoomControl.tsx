import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function ZoomControl() {
  const [zoomLevel, setZoomLevel] = useState(100);

  useEffect(() => {
    const savedZoom = localStorage.getItem("zoomLevel");
    const initialZoom = savedZoom ? parseInt(savedZoom) : 100;
    setZoomLevel(initialZoom);
    applyZoom(initialZoom);
  }, []);

  const applyZoom = (level: number) => {
    document.documentElement.style.fontSize = `${level}%`;
  };

  const increaseZoom = () => {
    const newZoom = Math.min(zoomLevel + 10, 150);
    setZoomLevel(newZoom);
    localStorage.setItem("zoomLevel", newZoom.toString());
    applyZoom(newZoom);
  };

  const decreaseZoom = () => {
    const newZoom = Math.max(zoomLevel - 10, 80);
    setZoomLevel(newZoom);
    localStorage.setItem("zoomLevel", newZoom.toString());
    applyZoom(newZoom);
  };

  const resetZoom = () => {
    setZoomLevel(100);
    localStorage.setItem("zoomLevel", "100");
    applyZoom(100);
  };

  return (
    <div className="flex items-center gap-1 border border-border rounded-md p-1">
      <Button
        variant="ghost"
        size="icon"
        onClick={decreaseZoom}
        disabled={zoomLevel <= 80}
        data-testid="button-zoom-out"
        className="h-8 w-8"
      >
        <ZoomOut className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={resetZoom}
        data-testid="button-zoom-reset"
        className="h-8 w-8"
      >
        <RotateCcw className="h-3 w-3" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={increaseZoom}
        disabled={zoomLevel >= 150}
        data-testid="button-zoom-in"
        className="h-8 w-8"
      >
        <ZoomIn className="h-4 w-4" />
      </Button>
      <div className="px-2 text-xs font-mono text-muted-foreground min-w-[3rem] text-center" data-testid="text-zoom-level">
        {zoomLevel}%
      </div>
    </div>
  );
}
