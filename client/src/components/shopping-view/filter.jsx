import { filterOptions } from "@/config";
import { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { useTranslation } from "react-i18next";

function ProductFilter({ filters, handleFilter }) {
  const {t} = useTranslation()
  const filterKeyTranslations = {
    category: t("category"),
    brand: t("brand"),
  };
  return (
    <div className="bg-background rounded-lg shadow-sm">
      <div className="p-4 border-b">
      <h2 className="text-lg font-extrabold">{t("filters")}</h2>
      </div>
      <div className="p-4 space-y-4">
        {Object.keys(filterOptions(t)).map((keyItem) => (
          <Fragment>
            <div>
            <h3 className="text-base font-bold">{filterKeyTranslations[keyItem] || keyItem}</h3>
              <div className="grid gap-2 mt-2">
                {filterOptions(t)[keyItem].map((option) => (
                  <Label className="flex font-medium items-center gap-2 ">
                    <Checkbox
                      checked={
                        filters &&
                        Object.keys(filters).length > 0 &&
                        filters[keyItem] &&
                        filters[keyItem].indexOf(option.id) > -1
                      }
                      onCheckedChange={() => handleFilter(keyItem, option.id)}
                    />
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

export default ProductFilter;
