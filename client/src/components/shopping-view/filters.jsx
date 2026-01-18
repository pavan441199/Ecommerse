import { filterOptions } from "@/config";
import { Label } from "@radix-ui/react-label";
import { Fragment } from "react";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";

function ProductFilters({ filters, setFilters, handleFilterChange }) {
    return (
        <div className="bg-background rounded-md  shadow-sm">
            <div className="p-4 border-b ">
                <h2 className="text-lg font-extrabold">Filters</h2>
            </div>

            <div className="p-4 space-y-4 ">
                {filterOptions.map((filterItem) => (
                    <Fragment key={filterItem.id}>
                        <div>
                            <h3 className="text-base font-bold">{filterItem.label}</h3>
                            <div className="grid gap-2 mt-2">
                                {filterItem.options.map((option) => (
                                    <Label key={option.id} className="flex items-center gap-2 font-medium">
                                        <Checkbox
                                            checked={filters && Object.keys(filters).length > 0 && filters[filterItem.id] && filters[filterItem.id].indexOf(option.id) > -1}
                                            onCheckedChange={(value) => handleFilterChange(filterItem.id, option.id)} />
                                        {option.label}
                                    </Label>
                                ))}
                            </div>
                        </div>
                        <Separator />
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

export default ProductFilters;
