"use client";

import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import { closeSettings } from "@/app/redux/slice/ui.slice";
import Sheet from "../shared/Sheet";
import { resetSettings, updateSettings } from "@/app/redux/slice/settings.slice";

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const { settingsOpen } = useAppSelector((state) => state.ui);
  const { arabicFont, arabicSize, translationSize } = useAppSelector((state) => state.settings);

  return (
    <Sheet
      open={settingsOpen}
      onClose={() => dispatch(closeSettings())}
      side="left"
      width="w-96"
      title="Settings"
    >
      <div className="flex flex-col h-full p-4 space-y-6">

        {/* Section: Arabic Font */}
        <div>
          <label className="text-secondary text-sm">
            Arabic Font
          </label>
          <select
            value={arabicFont}
            onChange={(e) =>
              dispatch(updateSettings({ arabicFont: e.target.value as any }))
            }
            className="input mt-2"
          >
            <option value="amiri">Amiri</option>
            <option value="uthmanic">Uthmanic</option>
          </select>
        </div>


      </div>
    </Sheet>
  );
}
