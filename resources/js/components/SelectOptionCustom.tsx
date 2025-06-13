import { Fragment, useState } from "react";
import { Combobox, Transition } from "@headlessui/react";
import { Check, ChevronsUpDown, CircleAlert } from "lucide-react";
import { Label } from "./ui/label";

interface Option {
    id: string | number;
    name: string;
}

interface Props {
    labelName?: string;
    options: Option[];
    errors?: string;
    value: string; // *pastikan ini string*
    onChange: (value: string) => void;
    htmlFor?: string;
    optionName?: string;
    variant?: "wajib" | "optional" | "none";
}

const SelectOptionCustom: React.FC<Props> = ({
    labelName,
    options,
    errors,
    value,
    onChange,
    htmlFor,
    optionName,
    variant,
}) => {
    const [query, setQuery] = useState("");

    const filteredOptions =
        query === ""
            ? options
            : options.filter((opt) =>
                opt.name.toLowerCase().includes(query.toLowerCase())
            );

    // Cari option yang sesuai value (string)
    const selectedOption = options.find((opt) => opt.id.toString() === value) || null;

    return (
        <div className="flex flex-col gap-2">
            {labelName && (
                <Label variant={variant} htmlFor={htmlFor} className="font-medium text-sm">
                    {labelName}
                </Label>
            )}

            <Combobox value={value} onChange={onChange}>
                <div className="relative">
                    <Combobox.Input
                        className={`
                            w-full border border-gray-300 dark:border-gray-700 
                            rounded-lg py-2 pl-3 pr-10 text-sm leading-5
                            text-gray-900 dark:text-white
                            bg-white dark:bg-[#23272f]
                            focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white
                            focus:border-transparent transition
                        `}
                        displayValue={(val: string) => {
                            const sel = options.find((opt) => opt.id.toString() === val);
                            return sel ? sel.name : "";
                        }}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={`- ${optionName || "Select"} -`}
                        id={htmlFor}
                    />
                    <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <ChevronsUpDown className="w-5 h-5 text-gray-400 dark:text-gray-300" aria-hidden="true" />
                    </Combobox.Button>

                    <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                        afterLeave={() => setQuery("")}
                    >
                        <Combobox.Options
                            className={`
                                absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md
                                bg-white dark:bg-[#23272f]
                                py-1 text-base shadow-lg
                                ring-1 ring-black ring-opacity-5
                                dark:ring-white dark:ring-opacity-10
                                focus:outline-none sm:text-sm
                                border border-gray-200 dark:border-gray-700
                            `}
                        >
                            {filteredOptions.length === 0 && query !== "" ? (
                                <div className="relative cursor-default select-none py-2 px-4 text-gray-700 dark:text-gray-200">
                                    Tidak ada data ditemukan.
                                </div>
                            ) : (
                                filteredOptions.map((opt) => (
                                    <Combobox.Option
                                        key={opt.id}
                                        className={({ active }) =>
                                            `relative cursor-default select-none py-2 pl-10 pr-4
                                            ${active
                                                ? "bg-black text-white dark:bg-white dark:text-black"
                                                : "text-gray-900 dark:text-gray-200"}`
                                        }
                                        value={opt.id.toString()}
                                    >
                                        {({ selected, active }) => (
                                            <>
                                                <span
                                                    className={`block truncate ${selected ? "font-semibold" : "font-normal"}`}
                                                >
                                                    {opt.name}
                                                </span>
                                                {selected ? (
                                                    <span
                                                        className={`absolute inset-y-0 left-0 flex items-center pl-3 
                                                            ${active
                                                                ? "text-white dark:text-black"
                                                                : "text-black dark:text-white"}`}
                                                    >
                                                        <Check className="w-5 h-5" aria-hidden="true" />
                                                    </span>
                                                ) : null}
                                            </>
                                        )}
                                    </Combobox.Option>
                                ))
                            )}
                        </Combobox.Options>
                    </Transition>
                </div>
            </Combobox>

            {errors && (
                <p className="text-sm flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/40 p-2 rounded-lg">
                    <CircleAlert className="w-4 h-4" />
                    <span>{errors}</span>
                </p>
            )}
        </div>
    );
};

export default SelectOptionCustom;
