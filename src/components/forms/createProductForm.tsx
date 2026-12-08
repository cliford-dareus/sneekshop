"use client";
import React, { useState, useTransition } from "react";
import Input from "../ui/input";
import { useForm } from "react-hook-form";
import Label from "../ui/label";
import { $Enums, Prisma } from "@prisma/client";
import {
  getSubCategories,
  productsColors,
  productsSizes,
} from "@/config/products";
import ImagesFilesInput from "../images_files_input";
import { FileWithPreview } from "@/libs/type";
import { generateReactHelpers } from "@uploadthing/react/hooks";
import { OurFileRouter } from "@/app/api/uploadthing/core";
import { createProduct, isProductUnique } from "@/app/_actions/product";
import Button from "../ui/button";

type Props = {
  sellerId: string;
};

export interface InputProps {
  id: string;
  title: string;
  description: string;
  category: $Enums.Category;
  subCategory: string;
  price: number;
  color: string | string[];
  images: File[];
  inventory: number;
  sizes: $Enums.Size[];
  delivery: $Enums.DeliveryOption;
}

const { useUploadThing } = generateReactHelpers<OurFileRouter>();

const CreateProductForm = ({ sellerId }: Props) => {
  const [isPending, startTransition] = useTransition();
  const [files, setFiles] = useState<FileWithPreview[] | null>(null);
  const form = useForm<InputProps>({
    defaultValues: {
      category: "CLOTHING",
      sizes: [],
      delivery: "STANDARD",
    },
  });

  const { startUpload, isUploading } = useUploadThing("imageUploader", {});
  const subcategories = getSubCategories(form.watch("category"));

  const onsubmit = (data: InputProps) => {
    startTransition(async () => {
      try {
        await isProductUnique({ title: data.title });

        const images = Array.isArray(files)
          ? await startUpload(data.images).then((res) => {
              const formattedImages = res?.map((image) => ({
                id: image.key,
                name: image.key.split("_")[1] ?? image.key,
                url: image.url,
              }));
              return formattedImages ?? null;
            })
          : null;

        await createProduct({
          ...data,
          images: JSON.stringify(images),
          sellerId,
          tags: ["NEW"],
        });

        form.reset();
        setFiles(null);
      } catch (error) {}
    });
  };

  return (
    <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-sm">
      <form
        className="flex flex-col gap-4"
        onSubmit={form.handleSubmit(onsubmit)}
      >
        <div className="flex flex-col">
          <Label name="Product name" />
          <Input
            placeholder="Lightweight White Air Runner..."
            name="title"
            type="text"
            register={form.register}
            errors={form.formState.errors}
          />
        </div>

        <div className="flex flex-col">
          <Label name="Product description" />
          <Input
            placeholder="Describe materials, fit, and key features..."
            name="description"
            type="text"
            register={form.register}
            errors={form.formState.errors}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <Label name="Product category" />
            <select
              className="text-slate-900 bg-[#F8F9FB] border border-slate-200 px-3.5 py-2.5 mt-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
              {...form.register("category")}
              name="category"
            >
              {Object.keys($Enums.Category).map((Category) => (
                <option key={Category} value={Category}>
                  {Category.toLocaleLowerCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            <Label name="Product subcategory" />
            <select
              className="text-slate-900 bg-[#F8F9FB] border border-slate-200 px-3.5 py-2.5 mt-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
              {...form.register("subCategory")}
              name="subCategory"
            >
              {subcategories.map((sub) => (
                <option key={sub.label} value={sub.value}>
                  {sub.label.toLocaleLowerCase()}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <Label name="Product price" />
            <Input
              placeholder="150"
              name="price"
              type="number"
              register={form.register}
              errors={form.formState.errors}
            />
          </div>

          <div className="flex flex-col">
            <Label name="Product inventory" />
            <Input
              placeholder="25"
              name="inventory"
              type="number"
              register={form.register}
              errors={form.formState.errors}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label name="Available sizes" />
          <div className="flex flex-wrap gap-2">
            {productsSizes.map((size) => (
              <label
                key={size}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700"
              >
                <input
                  type="checkbox"
                  value={size}
                  className="accent-[#5B4EF5]"
                  {...form.register("sizes")}
                />
                {size}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <Label name="Delivery option" />
          <select
            className="text-slate-900 bg-[#F8F9FB] border border-slate-200 px-3.5 py-2.5 mt-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
            {...form.register("delivery")}
          >
            <option value="STANDARD">Standard shipping</option>
            <option value="PICKUP">Pickup</option>
          </select>
        </div>

        <div className="flex flex-col">
          <Label name="Product color" />
          <select
            className="text-slate-900 bg-[#F8F9FB] border border-slate-200 px-3.5 py-2.5 mt-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4EF5]/30"
            multiple
            {...form.register("color")}
            name="color"
          >
            <optgroup>
              {productsColors.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <>
          <Label name="Product image" />
          <ImagesFilesInput
            files={files}
            setFiles={setFiles}
            name="images"
            disabled={isPending}
            isUploading
            maxSize={1024 * 1024 * 4}
            maxFiles={3}
            setvalue={form.setValue}
          />
        </>
        {!isPending && (
          <Button className="bg-[#5B4EF5] hover:bg-[#493CE0] text-white rounded-full py-2.5 mt-2">
            Add Product
          </Button>
        )}
      </form>
    </div>
  );
};

export default CreateProductForm;
