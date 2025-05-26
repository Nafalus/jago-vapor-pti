import React, { useState } from "react";
import { Input, InputProps } from "./ui/input";

import { Info } from "lucide-react";
import { Label } from "./ui/label";

interface InputLabelAdminEditProps {
    children?: React.ReactNode; // Define children prop
    labelFor: string;
    inputId: string;
    labelText: string;
    inputProps?: InputProps;
    errors: string;
    variant?: "wajib" | "optional" | "none";
}

const InputTextLabelEdit: React.FC<InputLabelAdminEditProps> = ({
    children,
    labelFor,
    inputId,
    labelText,
    inputProps,
    errors,
    variant,
}) => {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
                <div>
                    <Label
                        variant={variant}
                        className="cursor-pointer"
                        htmlFor={labelFor}
                    >
                        {labelText}
                    </Label>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative w-full">
                        {children}
                        <Input className="pl-9" id={inputId} {...inputProps} />
                    </div>
                </div>
            </div>
            <div
                className={`flex font-semibold items-center mr-10 ${
                    errors ? "justify-between" : "text-gray-500 justify-end"
                }`}
            >
                {errors && <p className="text-red-500 font-normal">{errors}</p>}
            </div>
        </div>
    );
};
export default InputTextLabelEdit;
