"use client";

import { useState } from "react";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import ToggleRow from "@/components/ui/ToggleRow";
import { Switch } from "@/components/ui/Switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  currencyOptions,
  languageOptions,
  notificationToggleItems,
} from "@/data/settings";

function SettingsContent() {
  const [marketingEmails, setMarketingEmails] = useState(true);
  const [bookingNotifications, setBookingNotifications] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState(languageOptions[0]);
  const [selectedCurrency, setSelectedCurrency] = useState(currencyOptions[0]);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <section className="px-15 pb-3">
      <div className="sticky top-0 z-10 bg-white">
        <PageBreadcrumb items={[{ label: "Profile" }, { label: "Settings & Preferences" }]} className="ml-[-13px]" />
      </div>

        <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500">Settings & Preferences</h1>

      <div className="mt-10 max-w-[760px] space-y-7">
        <h2 className="font-manrope text-[26px] font-extrabold text-black-100">Notifications</h2>

        <div className="flex flex-col gap-[40px]">
          {notificationToggleItems.map((item) => (
            <ToggleRow
              key={item.id}
              label={item.label}
              checked={
                item.id === "marketingEmails"
                  ? marketingEmails
                  : bookingNotifications
              }
              onCheckedChange={(value) =>
                item.id === "marketingEmails"
                  ? setMarketingEmails(value)
                  : setBookingNotifications(value)
              }
              className="w-full max-w-[740px]"
              labelClassName="text-[16px] font-extrabold text-black-100"
            />
          ))}
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-manrope text-[18px] font-extrabold text-black-100">Language</h3>
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="h-12 w-full max-w-[560px] rounded-[10px] bg-white text-[18px] text-black-2">
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {languageOptions.map((language) => (
                <SelectItem key={language} value={language} className="cursor-pointer">
                  {language}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-manrope text-[18px] font-extrabold text-black-100">Currency</h3>
          <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
            <SelectTrigger className="h-12 w-full max-w-[560px] rounded-[10px] bg-white text-[18px] text-black-2">
              <SelectValue placeholder="Select a currency" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {currencyOptions.map((currency) => (
                <SelectItem key={currency} value={currency} className="cursor-pointer">
                  {currency}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3 pt-2 text-[18px] font-medium text-black-100">
          <span className={darkMode ? "text-black-100" : "text-grey-3"}>Dark Mode</span>
          <Switch
            checked={darkMode}
            onCheckedChange={setDarkMode}
            className="h-[22px] w-[42px] rounded-full border-0 bg-grey-5 [&_[data-slot=switch-thumb]]:size-5 [&_[data-slot=switch-thumb][data-state=checked]]:translate-x-[20px] data-[state=checked]:bg-state-success"
            aria-label="Dark mode toggle"
          />
          <span className={!darkMode ? "text-black-100" : "text-grey-3"}>Light Mode</span>
        </div>
      </div>
    </section>
  );
}

export default SettingsContent;
