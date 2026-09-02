"use client";

import {
    Controller,
    Path,
    PathValue,
} from "react-hook-form";
import type { CommonFormProps, FormControl } from "@/types/forms";
import { Input } from "@/components/ui/Input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { PasswordField } from "@/components/common/PasswordField";

export function CommonForm<T extends Record<string, unknown>>({
    formControls,
    onSubmit,
    buttonText,
    isBtnDisabled,
    methods,
    maxHeight = "60vh",
    className,
}: CommonFormProps<T>) {
    const { register, handleSubmit, setValue, watch, control: rhfControl } = methods;

    const formValues = watch();

    // checks for every control has a value (non-empty) and makes the submit
    // button disabled until all form controls are filled.
    const areAllFieldsFilled = formControls.every(({ name }) => {
        const currentInputValue = formValues[name];
        return typeof currentInputValue === "boolean" || (currentInputValue != null && String(currentInputValue).trim() !== "");
    });


    const renderInputsByComponentType = (control: FormControl<T>) => {
        const currentFieldValue = (formValues[control.name as keyof T] ?? "") as string;

        switch (control.componentType) {
            case "input":
                return (
                    <div className="relative w-full">
                        <Input
                            type={control.type}
                            id={control.name}
                            placeholder={control.placeholder}
                            {...register(control.name as Path<T>)}
                            className="rounded w-full"
                        />
                        {control.renderExtra?.(currentFieldValue)}
                    </div>
                );

            case "password":
                return (
                    <Controller
                        name={control.name as Path<T>}
                        control={rhfControl}
                        render={({ field }) => (
                            <>
                                <PasswordField
                                    id={control.name}
                                    value={(field.value ?? "") as string}
                                    onChange={(value) => field.onChange(value)}
                                    placeholder={control.placeholder ?? ""}
                                />
                                {control.renderExtra?.(currentFieldValue)}
                            </>
                        )}
                    />
                );

            case "textarea":
                return (
                    <Textarea
                        id={control.name}
                        placeholder={control.placeholder}
                        {...register(control.name as Path<T>)}
                        className="w-full"
                    />
                );

            case "select":
                return (
                    <Select
                        onValueChange={(selectedValue) =>
                            setValue(control.name as Path<T>, selectedValue as PathValue<T, Path<T>>)
                        }
                        value={currentFieldValue}
                    >
                        <SelectTrigger className="w-full bg-white rounded-none">
                            <SelectValue placeholder={control.placeholder} />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                            {control.options?.map((option) => (
                                <SelectItem
                                    key={option.id}
                                    value={option.id}
                                    className="hover:bg-black hover:text-white transition-all cursor-pointer"
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                );


            default:
                return (
                    <Textarea
                        id={control.name}
                        placeholder={control.placeholder}
                        {...register(control.name as Path<T>)}
                        className="w-full"
                    />
                );
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}
            className={`no-scrollbar ${className ?? ""}`.trim()}
            style={{ maxHeight: maxHeight, overflowY: "auto" }}
        >
            <div
                className="flex flex-col gap-3 w-full p-3"
            >
                {formControls.map((control) => (
                    <div
                        className="flex flex-col items-start w-full gap-2 mb-1"
                        key={control.name}
                    >
                        <label
                            htmlFor={control.name}
                            className="text-[#282828] text-center font-semibold sm:text-left w-full"
                            style={{ fontFamily: "Manrope" }}
                        >
                            {control.label}
                        </label>
                        {renderInputsByComponentType(control)}
                    </div>
                ))}
            </div>

            <Button
                disabled={(isBtnDisabled ?? false) || !areAllFieldsFilled}
                type="submit"
                size="normal"
                className="mt-6  hover:bg-[#0e2f3c] bg-[#0e2f3cee]  text-[#ffffff] md:p-7 rounded-lg cursor-pointer"
            >
                {buttonText || "Submit"}
            </Button>
        </form>
    );
}
